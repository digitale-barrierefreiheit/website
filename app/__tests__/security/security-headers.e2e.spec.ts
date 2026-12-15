/**
 * Checks the security headers of the built site: the configuration of Azure Static Web Apps that
 * the build generates sends them with every response, and no page breaks the content security
 * policy, so that browsers block nothing that a page needs.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { expect, test } from '@playwright/test'
import { SECURITY_HEADERS } from '../../security-headers'
import { TEST_URLS } from '../routes'

/**
 * Configuration of Azure Static Web Apps that the build generates.
 */
const AZURE_CONFIGURATION_PATH = resolve(import.meta.dirname, '../../../staticwebapp.config.json')

/**
 * Window of a page that records the violations of its content security policy.
 */
interface WindowWithViolations {
  /** Directive and blocked address of every violation, e.g. `script-src-elem: inline`. */
  contentSecurityPolicyViolations?: string[]
}

test('the configuration of Azure Static Web Apps sends the security headers', () => {
  const configuration = JSON.parse(readFileSync(AZURE_CONFIGURATION_PATH, 'utf8')) as {
    globalHeaders?: Record<string, string>
  }

  expect(configuration.globalHeaders).toEqual(SECURITY_HEADERS)
})

for (const path of TEST_URLS) {
  test(`${path} keeps to the content security policy`, async ({ page }) => {
    await page.route('**/*', async (route) => {
      const response = await route.fetch()
      await route.fulfill({ response, headers: { ...response.headers(), ...SECURITY_HEADERS } })
    })
    await page.addInitScript(() => {
      const violations: string[] = []
      Object.assign(window, { contentSecurityPolicyViolations: violations })
      document.addEventListener('securitypolicyviolation', (event) => {
        violations.push(`${event.violatedDirective}: ${event.blockedURI}`)
      })
    })

    const response = await page.goto(path, { waitUntil: 'networkidle' })

    expect(response?.status()).toBe(200)
    expect(
      await page.evaluate(
        () => (window as WindowWithViolations).contentSecurityPolicyViolations ?? [],
      ),
    ).toEqual([])
  })
}
