import { defineConfig, devices } from '@playwright/test'
export default defineConfig({
  testDir: './e2e',
  use: { ...devices['Pixel 7'], baseURL: 'http://localhost:5180', trace: 'retain-on-failure' },
  webServer: [
    {
      command: 'npm start -w api',
      url: 'http://localhost:4000/products',
      reuseExistingServer: !process.env.CI,
    },
    {
      command: 'npm run build -w kit && npm run dev -w web-host',
      url: 'http://localhost:5180',
      reuseExistingServer: !process.env.CI,
    },
  ],
})
