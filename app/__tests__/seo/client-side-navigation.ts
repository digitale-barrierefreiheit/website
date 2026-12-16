/**
 * Follows links on a page of the built site whose scripts have run, as its router does: without
 * loading a new document, so that end-to-end tests can check what such a navigation leaves behind.
 *
 * @module
 */
import { expect, type Locator } from '@playwright/test'

/**
 * Follows a link without loading a new document, as the router of the website does once the
 * scripts of the page have run.
 *
 * @param link - Link to another page of the website.
 * @throws If the browser does not reach the page the link leads to, or if it loads a new document
 *   for it, e.g. because the scripts of the page did not run.
 */
export async function followLinkWithoutReload(link: Locator): Promise<void> {
  const page = link.page()
  const destination = (await link.getAttribute('href')) ?? ''
  const documentCreatedAt = await page.evaluate(() => performance.timeOrigin)

  await link.click()

  await expect(page).toHaveURL(destination)
  expect(await page.evaluate(() => performance.timeOrigin)).toBe(documentCreatedAt)
}
