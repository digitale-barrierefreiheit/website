/**
 * Checks that no page of the built site is heavier than a budget, so that every page loads fast
 * also on slow mobile connections and costs visitors with small data plans little. The budget
 * counts every resource that the browser loads for a page: the images that it loads only near the
 * viewport, and the resources that it prefetches for other pages.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Largest total size in bytes of the resources that the browser loads for one page, uncompressed.
 */
const PAGE_WEIGHT_BUDGET = 1_000_000

/**
 * Scrolls through the whole page, so that the browser loads the images that it loads only near the
 * viewport, and waits until all images of the page have loaded.
 *
 * @param page - Page to scroll through.
 */
async function loadAllImages(page: Page): Promise<void> {
  await page.evaluate(async () => {
    for (let top = 0; top < document.documentElement.scrollHeight; top += window.innerHeight) {
      window.scrollTo(0, top)
      await new Promise((resolve) => requestAnimationFrame(resolve))
    }
  })
  await page.waitForFunction(() => [...document.images].every((image) => image.complete))
}

for (const path of TEST_URLS) {
  test(`${path} loads at most ${PAGE_WEIGHT_BUDGET / 1_000_000} MB`, async ({ page }) => {
    const responseSizes: Promise<number>[] = []
    page.on('requestfinished', (request) => {
      responseSizes.push(request.sizes().then((sizes) => sizes.responseBodySize))
    })

    await page.goto(path, { waitUntil: 'networkidle' })
    await loadAllImages(page)

    const pageWeight = (await Promise.all(responseSizes)).reduce((sum, size) => sum + size, 0)
    expect(pageWeight).toBeLessThanOrEqual(PAGE_WEIGHT_BUDGET)
  })
}
