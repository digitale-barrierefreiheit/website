/**
 * Checks that the built site publishes the file `security.txt` at the address that RFC 9116
 * defines, as plain text that names a contact for reports of vulnerabilities.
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
