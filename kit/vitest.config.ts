import { defineConfig } from 'vitest/config'
import { vitestTestingLibraryPlugin } from '@lynx-js/react/testing-library/plugins'
export default defineConfig({
  define: { __CARTKIT_API__: JSON.stringify('http://localhost:4000') },
  test: {
    coverage: { provider: 'v8', include: ['src/components/*.tsx'], reporter: ['text', 'lcov'], thresholds: { lines: 90 } },
  },
  plugins: [vitestTestingLibraryPlugin()],
})
