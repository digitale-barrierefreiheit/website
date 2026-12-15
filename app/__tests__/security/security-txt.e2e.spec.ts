/**
 * Checks that the built site publishes the file `security.txt` at the address that RFC 9116
 * defines, as plain text that names a contact for reports of vulnerabilities, and that its policy
 * leads to the section of the privacy policy on reporting vulnerabilities.
 *
 * @module
 */
import { expect, test } from '@playwright/test'

/**
 * Address of the file that RFC 9116 defines.
 */
const SECURITY_TXT_PATH = '/.well-known/security.txt'

test('the website publishes its security.txt as plain text with a contact', async ({ request }) => {
  const response = await request.get(SECURITY_TXT_PATH)

  expect(response.status()).toBe(200)
  expect(response.headers()['content-type']).toMatch(/^text\/plain/)
  expect(await response.text()).toMatch(/^Contact: \S+/m)
})

test('the policy of the security.txt leads to the heading on reporting vulnerabilities', async ({
  page,
  request,
}) => {
  const securityTxt = await (await request.get(SECURITY_TXT_PATH)).text()
  const policy = new URL(/^Policy: (\S+)$/m.exec(securityTxt)?.[1] ?? '')

  await page.goto(`${policy.pathname}${policy.hash}`)
  const target = page.locator(policy.hash)

  await expect(target).toHaveRole('heading')
  await expect(target).toHaveText('Sicherheitslücke melden')
})
