/**
 * Checks that every image on every page of the built site states its width and height in its
 * attributes, so that the browser reserves its space before the image has loaded and the text
 * around it does not jump while the page loads.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

for (const path of TEST_URLS) {
  test(`${path} states the width and height of every image`, async ({ page }) => {
    await page.goto(path, { waitUntil: 'networkidle' })

    const imagesWithoutDimensions = await page
      .locator('img:not([width][height])')
      .evaluateAll((images) => images.map((image) => image.getAttribute('src') ?? ''))

    expect(imagesWithoutDimensions).toEqual([])
  })
}
