import { defineConfig } from '@rsbuild/core'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  html: { template: './index.html' },
  server: {
    port: 5180,
    strictPort: true,
    publicDir: [{ name: fileURLToPath(new URL('../kit/dist/', import.meta.url)) }],
  },
})
