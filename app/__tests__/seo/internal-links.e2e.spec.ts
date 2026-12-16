/**
 * Checks that the internal links of every page of the built site lead directly to the canonical
 * addresses of pages, so that neither visitors nor crawlers take a detour over a redirect and
 * search engines find every page under the one address under which they index it. Links to files,
 * such as the membership application, are left out.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Canonical paths of all pages, the only targets of internal links to pages.
 */
const PAGE_PATHS: ReadonlySet<string> = new Set(TEST_URLS)

/**
 * Path that ends in a file extension, e.g. `/files/mitgliedsantrag.pdf`.
 */
const FILE_PATH = /\.[a-z\d]+$/i

test.use({ javaScriptEnabled: false })

for (const path of TEST_URLS) {
  test(`${path} links to pages under their canonical addresses only`, async ({ page }) => {
    await page.goto(path)

    const targets = await page
      .locator('a[href^="/"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''))
    const pageTargets = targets
      .map((target) => target.replace(/[?#].*$/, ''))
      .filter((target) => !FILE_PATH.test(target))

    expect(pageTargets.filter((target) => !PAGE_PATHS.has(target))).toEqual([])
  })
}
