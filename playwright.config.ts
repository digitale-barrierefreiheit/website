/**
 * Playwright configuration for the end-to-end tests of the built site: it serves the prerendered
 * pages from `.output/public` and runs every `*.e2e.spec.ts` file against them.
 *
 * @module
 */
import { defineConfig } from '@playwright/test'

/**
 * Port the built site is served on during the tests.
 */
const PORT = 4280

/**
 * URL the built site is served at during the tests.
 */
const BASE_URL = `http://127.0.0.1:${PORT}`

export default defineConfig({
  testDir: './app',
  testMatch: '**/*.e2e.spec.ts',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [['list'], ['junit', { outputFile: 'junit/e2e.xml' }]] : 'list',
  use: {
    baseURL: BASE_URL,
    launchOptions: { executablePath: process.env.CHROME_PATH || undefined },
  },
  webServer: {
    command: `npx --no sirv .output/public --host 127.0.0.1 --port ${PORT}`,
    url: BASE_URL,
    reuseExistingServer: false,
  },
})
