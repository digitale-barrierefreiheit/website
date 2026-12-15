/**
 * Checks the decorative symbols of the article about overlay tools on the built site: the crosses
 * of the reasons, the quotation marks of the quotes and the check marks of the features of
 * browsers MUST stand out from their background with a contrast ratio of at least 3:1 in light and
 * in dark mode.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'

/**
 * Path of the article about overlay tools.
 */
const ARTICLE_PATH = '/kb/overlay-tools'

/**
 * Lowest contrast ratio between a symbol and its background.
 */
const MINIMUM_CONTRAST = 3

/**
 * Color schemes in which the symbols MUST be visible.
 */
const COLOR_SCHEMES = ['light', 'dark'] as const

/**
 * Heading of the section with the reasons why overlay tools are no solution, whose cards show a
 * cross in front of their headings.
 */
const REASONS_HEADING = 'Warum Overlay-Tools keine nachhaltige Lösung sind'

/**
 * Heading of the section with the features of browsers, which show a check mark in front of their
 * headings.
 */
const FEATURES_HEADING = 'Der Browser kann vieles längst'

/**
 * Finds the section of the article that a second-level heading introduces.
 *
 * @param page - Article about overlay tools.
 * @param heading - Text of the heading of the section.
 * @returns Locator of the section.
 */
function findSectionHeadedBy(page: Page, heading: string): Locator {
  return page
    .getByRole('main')
    .locator('section')
    .filter({ has: page.getByRole('heading', { level: 2, name: heading }) })
}

/**
 * Finds the highest contrast ratio between any pixel of a screenshot and its top left pixel. Runs
 * in the browser.
 *
 * @param png - Screenshot, encoded as PNG in Base64.
 * @returns The highest contrast ratio, from 1 to 21.
 */
async function findHighestContrastWithCorner(png: string): Promise<number> {
  /**
   * Calculates the relative luminance of a pixel as WCAG defines it.
   *
   * @param pixels - Red, green, blue and alpha values of pixels.
   * @param index - Index of the red value of the pixel.
   * @returns Relative luminance from 0 for black to 1 for white.
   */
  function relativeLuminance(pixels: Uint8ClampedArray, index: number): number {
    const [red, green, blue] = [0, 1, 2].map((offset) => {
      const channel = pixels[index + offset]! / 255
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    }) as [number, number, number]
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue
  }

  const bytes = Uint8Array.from(atob(png), (character) => character.charCodeAt(0))
  const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/png' }), {
    colorSpaceConversion: 'none',
  })
  const canvas = new OffscreenCanvas(bitmap.width, bitmap.height)
  const context = canvas.getContext('2d') as OffscreenCanvasRenderingContext2D
  context.drawImage(bitmap, 0, 0)
  const pixels = context.getImageData(0, 0, bitmap.width, bitmap.height).data

  const cornerLuminance = relativeLuminance(pixels, 0)
  let highestContrast = 1
  for (let index = 0; index < pixels.length; index += 4) {
    const luminance = relativeLuminance(pixels, index)
    const lighter = Math.max(luminance, cornerLuminance)
    const darker = Math.min(luminance, cornerLuminance)
    highestContrast = Math.max(highestContrast, (lighter + 0.05) / (darker + 0.05))
  }
  return highestContrast
}

/**
 * Measures how much the symbol in front of the content of an element stands out from its
 * background. The symbol is the `::before` pseudo-element at the top left corner of the content of
 * the element, and its own top left corner shows the background.
 *
 * @param element - Element with the symbol.
 * @returns The highest contrast ratio between the symbol and its background, from 1 to 21.
 */
async function measureSymbolContrast(element: Locator): Promise<number> {
  await element.scrollIntoViewIfNeeded()
  const symbolArea = await element.evaluate((node) => {
    const box = node.getBoundingClientRect()
    const style = getComputedStyle(node)
    const symbol = getComputedStyle(node, '::before')
    return {
      x: box.left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft),
      y: box.top + parseFloat(style.borderTopWidth) + parseFloat(style.paddingTop),
      width: parseFloat(symbol.width),
      height: parseFloat(symbol.height),
    }
  })
  const screenshot = await element.page().screenshot({ clip: symbolArea, animations: 'disabled' })
  return element.page().evaluate(findHighestContrastWithCorner, screenshot.toString('base64'))
}

for (const colorScheme of COLOR_SCHEMES) {
  test.describe(`in ${colorScheme} mode`, () => {
    test.use({ colorScheme })

    test('the symbols stand out from their background', async ({ page }) => {
      await page.goto(ARTICLE_PATH, { waitUntil: 'networkidle' })

      const symbolHolders = {
        reasons: findSectionHeadedBy(page, REASONS_HEADING).getByRole('heading', { level: 3 }),
        quotes: page.getByRole('main').locator('blockquote'),
        features: findSectionHeadedBy(page, FEATURES_HEADING).getByRole('heading', { level: 3 }),
      }

      for (const [group, holders] of Object.entries(symbolHolders)) {
        await expect(holders.first()).toBeVisible()
        for (const holder of await holders.all()) {
          const name = `${group}: ${(await holder.textContent())?.trim().slice(0, 30)}`
          expect(await measureSymbolContrast(holder), name).toBeGreaterThanOrEqual(MINIMUM_CONTRAST)
        }
      }
    })
  })
}
