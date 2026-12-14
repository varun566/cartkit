import { pluginQRCode } from '@lynx-js/qrcode-rsbuild-plugin'
import { pluginReactLynx } from '@lynx-js/react-rsbuild-plugin'
import { defineConfig } from '@lynx-js/rspeedy'

export default defineConfig({
  plugins: [pluginQRCode(), pluginReactLynx()],
  server: { host: '0.0.0.0' },
  source: {
    define: {
      __CARTKIT_API__: JSON.stringify(process.env.CARTKIT_API_URL ?? 'http://localhost:4000'),
    },
  },
  environments: { web: {}, lynx: {} },
})
