import { pluginQRCode } from '@lynx-js/qrcode-rsbuild-plugin'
import { pluginReactLynx } from '@lynx-js/react-rsbuild-plugin'
import { defineConfig } from '@lynx-js/rspeedy'

const target = process.env.CARTKIT_TARGET ?? 'ios'
const targets = {
  ios: { port: 3100, api: 'http://localhost:4000' },
  android: { port: 3101, api: 'http://10.0.2.2:4000' },
  phone: { port: 3102, api: undefined },
} as const

if (!(target === 'ios' || target === 'android' || target === 'phone')) {
  throw new Error('CARTKIT_TARGET must be ios, android, or phone')
}
const native = targets[target]
const nativeApi = process.env.CARTKIT_API_URL || native.api
if (!nativeApi) throw new Error('Set CARTKIT_API_URL to the computer’s LAN API URL for a phone')
function defineApi(url: string) {
  return { source: { define: { __CARTKIT_API__: JSON.stringify(url) } } }
}

export default defineConfig({
  ...(process.env.CARTKIT_TARGET && { output: { distPath: { root: `node_modules/.cache/cartkit-explorer/${target}` } } }),
  plugins: [pluginQRCode(), pluginReactLynx()],
  server: { host: '0.0.0.0', port: native.port, strictPort: true },
  environments: {
    web: defineApi(process.env.CARTKIT_WEB_API_URL || 'http://localhost:4000'),
    lynx: defineApi(nativeApi),
  },
})
