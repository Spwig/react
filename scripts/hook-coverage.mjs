#!/usr/bin/env node
/**
 * Hook coverage audit for @spwig/react.
 *
 * @spwig/react is a thin hook layer over @spwig/sdk: every SDK client method
 * that a React app would call should have a hook wrapping it. This audit
 * answers "which SDK methods have no hook?" — statically, no server.
 *
 * It reflects over a live SpwigClient instance (from the built @spwig/sdk,
 * resolved through the node_modules symlink) to enumerate every module method,
 * then greps the hook sources for a qualified reference (`.<module>.<method>(`).
 * Anything unreferenced is a gap — either write a hook, or record it in
 * hook-coverage-allowlist.mjs with a reason (many SDK methods are intentionally
 * not hooked: webhook signature verification, server-only helpers, etc.).
 *
 * Run directly for a report:  node scripts/hook-coverage.mjs
 * Consumed by the gate test:  src/hook-coverage.test.ts
 */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { SpwigClient } from '@spwig/sdk';

const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = dirname(HERE);
const HOOKS_DIR = join(ROOT, 'src/hooks');

/** Method names present on any object/class instance (own + prototype), minus
 *  the constructor and anything private-looking. */
function methodsOf(obj) {
  const names = new Set();
  let proto = obj;
  while (proto && proto !== Object.prototype) {
    for (const n of Object.getOwnPropertyNames(proto)) {
      if (n === 'constructor' || n.startsWith('_')) continue;
      const desc = Object.getOwnPropertyDescriptor(proto, n);
      if (desc && typeof desc.value === 'function') names.add(n);
    }
    proto = Object.getPrototypeOf(proto);
  }
  return names;
}

/** Enumerate every callable SDK method as `{ module, method, ref }`, recursing
 *  one level into container modules (admin, pos). `ref` is what a hook that
 *  calls it must contain, e.g. `.checkout.setContact(` / `.analytics.getTraffic(`. */
/** Enumerable client keys that are not part of the public API surface. `http`
 *  is the private transport (TS `private` is erased at runtime, so it shows up
 *  in reflection); it is not something a hook wraps. */
const NON_API_KEYS = new Set(['http']);

export function sdkMethods() {
  const client = new SpwigClient({ baseUrl: 'http://localhost' });
  const out = [];
  for (const modName of Object.keys(client)) {
    if (NON_API_KEYS.has(modName)) continue;
    const mod = client[modName];
    if (!mod || typeof mod !== 'object') continue;
    const methods = methodsOf(mod);
    if (methods.size === 0) {
      // A container module (admin, pos): its own keys are the sub-modules.
      for (const subName of Object.keys(mod)) {
        const sub = mod[subName];
        if (!sub || typeof sub !== 'object') continue;
        for (const method of methodsOf(sub)) {
          out.push({ module: `${modName}.${subName}`, method, ref: `.${subName}.${method}(` });
        }
      }
      continue;
    }
    for (const method of methods) {
      out.push({ module: modName, method, ref: `.${modName}.${method}(` });
    }
  }
  return out;
}

/** Concatenated hook source. */
export function hookSource(dir = HOOKS_DIR) {
  return readdirSync(dir)
    .filter((f) => f.endsWith('.ts') || f.endsWith('.tsx'))
    .filter((f) => !f.endsWith('.test.ts') && !f.endsWith('.test.tsx'))
    .map((f) => readFileSync(join(dir, f), 'utf8'))
    .join('\n');
}

/** SDK methods with no hook referencing them. */
export function uncoveredMethods() {
  const src = hookSource();
  return sdkMethods()
    .filter(({ ref }) => !src.includes(ref))
    .map(({ module, method }) => `${module}.${method}`)
    .sort();
}

// --- CLI ------------------------------------------------------------------
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const all = sdkMethods();
  const uncovered = uncoveredMethods();
  console.log(`sdk methods:      ${all.length}`);
  console.log(`without a hook:   ${uncovered.length}`);
  console.log(`\n=== SDK METHODS WITH NO HOOK ===`);
  for (const m of uncovered) console.log('  ' + m);
}
