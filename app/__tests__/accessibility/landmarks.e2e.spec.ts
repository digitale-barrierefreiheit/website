/**
 * Checks the landmarks of every page of the built site, with which screen reader users jump to the
 * main areas of a page. Complementary landmarks stand beside the main content and not inside it, so
 * that images and key figures within the text are not announced as areas of their own. The test
 * reads the accessibility tree of the browser, because axe-core does not count an `<aside>` inside
 * `<main>` as a landmark, while browsers and screen readers do.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

for (const path of TEST_URLS) {
  test(`${path} has no complementary landmark inside its main content`, async ({ page }) => {
    await page.goto(path)

    await expect(page.getByRole('main').getByRole('complementary')).toHaveCount(0)
  })
}
