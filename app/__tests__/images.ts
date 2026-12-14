/**
 * Assertions about the images of the built site for the end-to-end tests.
 *
 * @module
 */
import { expect, type Locator } from '@playwright/test'

/**
 * Measures the intrinsic width of an image once the browser has loaded it. Runs in the browser.
 *
 * @param image - Image to measure.
 * @returns Intrinsic width of the image in pixels, or 0 while it is loading or if it is broken.
 */
function measureLoadedWidth(image: HTMLImageElement): number {
  return image.complete ? image.naturalWidth : 0
}

/**
 * Asserts that the browser loads and shows an image, also one that it loads only when the image
 * comes near the viewport.
 *
 * @param image - Locator of the `<img>` element.
 * @throws If the image is still loading at the timeout of the assertion or cannot be loaded.
 */
export async function expectImageLoaded(image: Locator): Promise<void> {
  await image.scrollIntoViewIfNeeded()
  await expect.poll(() => image.evaluate(measureLoadedWidth)).toBeGreaterThan(0)
}
