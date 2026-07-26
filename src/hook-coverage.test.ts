import { describe, it, expect } from 'vitest';
// @ts-expect-error — plain ESM helpers, no type declarations needed for a test.
import { sdkMethods, uncoveredMethods } from '../scripts/hook-coverage.mjs';
// @ts-expect-error — see above.
import { UNHOOKED } from '../scripts/hook-coverage-allowlist.mjs';

/**
 * Hook coverage gate. Guarantees no SILENT gap between @spwig/sdk and the hook
 * layer: every SDK method is either wrapped by a hook or explicitly recorded in
 * hook-coverage-allowlist.mjs. Adding an SDK method (e.g. a new module method)
 * without a hook, and without recording the decision, fails the build.
 *
 * It does not assert the hooks behave — that's src/hooks/*.test.tsx.
 */
describe('hook coverage', () => {
  it('reflects a plausible SDK surface', () => {
    // Guards against reflection silently returning nothing and passing falsely.
    expect((sdkMethods() as unknown[]).length).toBeGreaterThan(200);
  });

  it('has no SDK method without a hook that is not allowlisted', () => {
    const uncovered = uncoveredMethods() as string[];
    const unexpected = uncovered.filter((m) => !UNHOOKED.has(m));
    expect(unexpected, `New SDK methods with no React hook and not in hook-coverage-allowlist.mjs:\n${unexpected.join('\n')}`).toEqual([]);
  });

  it('has no STALE allowlist entries (methods since hooked or removed from the SDK)', () => {
    const uncovered = new Set(uncoveredMethods() as string[]);
    const stale = [...UNHOOKED].filter((m) => !uncovered.has(m as string));
    expect(stale, `Remove these now-covered/removed methods from hook-coverage-allowlist.mjs:\n${stale.join('\n')}`).toEqual([]);
  });
});
