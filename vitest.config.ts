import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // happy-dom gives renderHook a DOM without the weight of jsdom. The
    // hook-coverage gate is environment-agnostic; the renderHook tests need this.
    environment: 'happy-dom',
    include: ['src/**/*.test.ts', 'src/**/*.test.tsx'],
  },
});
