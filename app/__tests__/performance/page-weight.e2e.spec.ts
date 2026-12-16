/**
 * Checks that no page of the built site is heavier than a budget, so that every page loads fast
 * also on slow mobile connections and costs visitors with small data plans little. The budget
 * counts every resource that the browser loads for a page: the images that it loads only near the
 * viewport, and the resources that it prefetches for other pages.
 *
 * @module
 */
import { expect, test, type Request } from '@playwright/test'
import { loadAllImages } from '../images'
import { TEST_URLS } from '../routes'

/**
 * Largest total size in bytes of the resources that the browser loads for one page, uncompressed.
 */
const PAGE_WEIGHT_BUDGET = 1_000_000

for (const path of TEST_URLS) {
  test(`${path} loads at most ${PAGE_WEIGHT_BUDGET / 1_000_000} MB`, async ({ page }) => {
    const responseSizes: Promise<number>[] = []
    /**
     * Records the size of the body of a response once its request has finished.
     *
     * @param request - The finished request.
     */
    const recordResponseSize = (request: Request) => {
      responseSizes.push(request.sizes().then((sizes) => sizes.responseBodySize))
    }
    page.on('requestfinished', recordResponseSize)

    await page.goto(path, { waitUntil: 'networkidle' })
    await loadAllImages(page)
    page.off('requestfinished', recordResponseSize)

    const pageWeight = (await Promise.all(responseSizes)).reduce((sum, size) => sum + size, 0)
    expect(pageWeight).toBeLessThanOrEqual(PAGE_WEIGHT_BUDGET)
  })
}
