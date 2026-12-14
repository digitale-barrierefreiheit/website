/**
 * Checks that every page of the built site reflows without horizontal scrolling at a width of
 * 320 CSS pixels, as WCAG success criterion 1.4.10 Reflow requires.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Viewport of WCAG success criterion 1.4.10: 320 CSS pixels wide, the equivalent of a 1280 CSS
 * pixel wide window at 400 % zoom.
 */
const REFLOW_VIEWPORT = { width: 320, height: 640 }

test.use({ viewport: REFLOW_VIEWPORT })

for (const path of TEST_URLS) {
  test(`${path} needs no horizontal scrolling at 320 CSS pixels`, async ({ page }) => {
    const response = await page.goto(path, { waitUntil: 'networkidle' })
    expect(response?.status()).toBe(200)

    const pageWidth = await page.evaluate(() => document.documentElement.scrollWidth)

    expect(pageWidth).toBeLessThanOrEqual(REFLOW_VIEWPORT.width)
  })
}
