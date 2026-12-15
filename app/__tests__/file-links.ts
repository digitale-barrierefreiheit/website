/**
 * Assertion for the end-to-end tests that a link to a file states the format and the size of the
 * file, e.g. "Mitgliedsantrag (PDF, 120 KB)", so that visitors know what they get before they
 * follow it.
 *
 * @module
 */
import { expect, type Locator } from '@playwright/test'

/**
 * Number of bytes in a kilobyte, as file managers count them.
 */
const BYTES_PER_KILOBYTE = 1024

/**
 * Asserts that the text of a link ends with the format and the size of the file that it links to,
 * e.g. "(PDF, 82 KB)", with the size rounded to whole kilobytes.
 *
 * @param link - Locator of the link to the file.
 * @throws If the link has no target, the file cannot be loaded or the link text does not end with
 *   the format and the size of the file.
 */
export async function expectFormatAndSizeInLinkText(link: Locator): Promise<void> {
  const href = await link.getAttribute('href')
  expect(href, 'link target').toBeTruthy()

  const response = await link.page().request.get(href ?? '')
  expect(response.ok(), `response for ${href}`).toBe(true)

  const format = (href ?? '').split('.').at(-1)?.toUpperCase()
  const kilobytes = Math.round((await response.body()).length / BYTES_PER_KILOBYTE)

  await expect(link).toHaveAccessibleName(new RegExp(`\\(${format}, ${kilobytes}\\sKB\\)$`))
}
