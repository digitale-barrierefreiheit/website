import { describe, test, beforeAll, afterAll, expect } from 'vitest'
import { spawn, type ChildProcessWithoutNullStreams } from 'child_process'
import { promisify } from 'util'
import { exec } from 'child_process'
import lighthouse, { type Flags } from 'lighthouse'
import * as chromeLauncher from 'chrome-launcher'

const execAsync = promisify(exec)

// Configuration
const SWA_PORT = 3000 // Default SWA CLI port
const BASE_URL = `http://localhost:${SWA_PORT}`
const SERVER_STARTUP_TIMEOUT = 120000 // 2 minutes

// URLs to test with Lighthouse
const TEST_URLS = [
  '/',
  '/accessibility',
  '/kb',
  '/kb/accessibility',
  '/kb/accessibility-providers',
  '/kb/overlay-tools',
]

describe('Lighthouse Accessibility Tests', () => {
  let swaProcess: ChildProcessWithoutNullStreams
  let chrome: chromeLauncher.LaunchedChrome

  beforeAll(async () => {
    // Start Azure Static Web Apps CLI
    console.log('Starting Azure Static Web Apps emulator...')

    swaProcess = spawn(
      'npx',
      [
        '@azure/static-web-apps-cli',
        'start',
        '.output/public',
        '--api-location',
        '.output/server',
        '--port',
        SWA_PORT.toString(),
      ],
      {
        stdio: ['pipe', 'pipe', 'pipe'],
        shell: true,
        env: {
          ...process.env,
          FUNCTIONS_WORKER_RUNTIME: 'node',
        },
      },
    )

    // Handle process output
    swaProcess.stdout.on('data', (data: any) => {
      console.log(`SWA CLI: ${data}`)
    })

    swaProcess.stderr.on('data', (data: any) => {
      console.error(`SWA CLI Error: ${data}`)
    })

    // Wait for server to be ready
    await waitForServer(BASE_URL, SERVER_STARTUP_TIMEOUT)
    console.log('Azure SWA emulator is ready!')

    // Launch Chrome for Lighthouse
    chrome = await chromeLauncher.launch({
      chromeFlags: ['--headless', '--no-sandbox', '--disable-dev-shm-usage'],
    })
  }, SERVER_STARTUP_TIMEOUT + 10000) // Add extra time for beforeAll timeout

  afterAll(async () => {
    // Clean up Chrome
    if (chrome) {
      await chrome.kill()
    }

    // Clean up SWA process
    if (swaProcess) {
      console.log('Shutting down Azure SWA emulator...')

      // Try graceful shutdown first
      swaProcess.kill('SIGTERM')

      // Wait a bit for graceful shutdown
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Force kill if still running
      if (!swaProcess.killed) {
        swaProcess.kill('SIGKILL')
      }
    }
  })

  // Generate a test for each URL
  TEST_URLS.forEach((path) => {
    test(
      `should have score of 1.0 for path ${path}`,
      async () => {
        const url = `${BASE_URL}${path}`
        console.log(`Running Lighthouse for: ${url}`)

        // Run Lighthouse
        const options: Flags = {
          logLevel: 'info',
          output: 'json',
          onlyCategories: ['accessibility', 'best-practices', 'seo'],
          port: chrome.port,
        }

        const runnerResult = await lighthouse(url, options)

        if (!runnerResult) {
          throw new Error(`Lighthouse failed to run for ${url}`)
        }

        const report = runnerResult.lhr

        // Basic assertions - customize these based on your requirements
        expect(report).toBeDefined()
        expect(report.categories).toBeDefined()

        // Accessibility checks
        const accessibilityScore = report.categories.accessibility?.score || 0
        console.log(`Accessibility score for ${path}: ${accessibilityScore * 100}`)
        expect(accessibilityScore).toBeGreaterThanOrEqual(1.0) // Adjust threshold as needed
      },
      {
        timeout: 60000,
      },
    )
  })
})

// Helper function to wait for server to be ready
async function waitForServer(url: string, timeout: number) {
  const startTime = Date.now()

  while (Date.now() - startTime < timeout) {
    try {
      const response = await fetch(url)
      if (response.ok) {
        return true
      }
    } catch (error) {
      // Server not ready yet, continue waiting
    }

    await new Promise((resolve) => setTimeout(resolve, 1000)) // Wait 1 second before retry
  }

  throw new Error(`Server at ${url} did not become ready within ${timeout}ms`)
}
