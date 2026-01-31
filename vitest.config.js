import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    globals: true,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.js'],
      exclude: ['src/**/*.test.js'],
      reporter: ['text', 'html'],
      thresholds: {
        statements: 98,
        branches: 98,
        functions: 96,
        lines: 100
      }
    }
  }
});
