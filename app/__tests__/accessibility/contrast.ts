/**
 * Measurement of the contrast of text over images and gradients for the end-to-end tests, as WCAG
 * success criteria 1.4.3 Contrast (Minimum) and 1.4.6 Contrast (Enhanced) require it. axe-core
 * cannot measure the contrast of text over a background image or gradient, so the text is compared
 * with the rendered pixels behind it.
 *
 * @module
 */
import type { Locator } from '@playwright/test'

/**
 * Screenshots of a text, encoded as PNG in Base64, from which the contrast of the text is measured.
 */
interface TextScreenshots {
  /** The text in black, which shows where its glyphs are. */
  blackText: string
  /** The text in white, which shows where its glyphs are. */
  whiteText: string
  /** The background of the text without its glyphs, but with their shadows or halos. */
  background: string
  /** Color of the text as CSS color value. */
  textColor: string
}

/**
 * Takes a screenshot of an element whose text has a given color.
 *
 * @param element - Element with the text.
 * @param color - CSS color value of the text, e.g. `transparent`.
 * @returns The screenshot, encoded as PNG in Base64.
 */
async function takeScreenshotInColor(element: Locator, color: string): Promise<string> {
  await element.evaluate((node: HTMLElement, textColor) => {
    node.style.setProperty('color', textColor, 'important')
  }, color)
  const screenshot = await element.screenshot({ animations: 'disabled' })
  await element.evaluate((node: HTMLElement) => node.style.removeProperty('color'))
  return screenshot.toString('base64')
}

/**
 * Finds the lowest contrast ratio between a text and the pixels behind its glyphs. A pixel belongs
 * to a glyph if the glyph covers at least half of it. Runs in the browser.
 *
 * @param screenshots - Screenshots of the text in black, in white and without glyphs, and the
 *   color of the text.
 * @returns The lowest contrast ratio, from 1 to 21, or `Infinity` if the element shows no glyph.
 */
async function findLowestContrast(screenshots: TextScreenshots): Promise<number> {
  /**
   * Decodes a screenshot into its pixels.
   *
   * @param png - Screenshot, encoded as PNG in Base64.
   * @returns Red, green, blue and alpha values of every pixel.
   */
  async function decode(png: string): Promise<Uint8ClampedArray> {
    const bytes = Uint8Array.from(atob(png), (character) => character.charCodeAt(0))
    const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/png' }), {
      colorSpaceConversion: 'none',
    })
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height)
    const context = canvas.getContext('2d') as OffscreenCanvasRenderingContext2D
    context.drawImage(bitmap, 0, 0)
    return context.getImageData(0, 0, bitmap.width, bitmap.height).data
  }

  /**
   * Converts a CSS color value, such as `oklch(…)`, into an sRGB color.
   *
   * @param color - CSS color value.
   * @returns Red, green and blue value from 0 to 255.
   */
  function toRgb(color: string): number[] {
    const context = new OffscreenCanvas(1, 1).getContext('2d') as OffscreenCanvasRenderingContext2D
    context.fillStyle = color
    context.fillRect(0, 0, 1, 1)
    return [...context.getImageData(0, 0, 1, 1).data.slice(0, 3)]
  }

  /**
   * Calculates the relative luminance of an sRGB color as WCAG defines it.
   *
   * @param red - Red value from 0 to 255.
   * @param green - Green value from 0 to 255.
   * @param blue - Blue value from 0 to 255.
   * @returns Relative luminance from 0 for black to 1 for white.
   */
  function relativeLuminance(red: number, green: number, blue: number): number {
    const [r, g, b] = [red, green, blue].map((value) => {
      const channel = value / 255
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    }) as [number, number, number]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }

  const [blackText, whiteText, background] = await Promise.all([
    decode(screenshots.blackText),
    decode(screenshots.whiteText),
    decode(screenshots.background),
  ])
  const [textRed, textGreen, textBlue] = toRgb(screenshots.textColor) as [number, number, number]
  const textLuminance = relativeLuminance(textRed, textGreen, textBlue)

  let lowestContrast = Infinity
  for (let index = 0; index < background.length; index += 4) {
    const coverage = (whiteText[index + 1]! - blackText[index + 1]!) / 255
    if (coverage >= 0.5) {
      const backgroundLuminance = relativeLuminance(
        background[index]!,
        background[index + 1]!,
        background[index + 2]!,
      )
      const lighter = Math.max(textLuminance, backgroundLuminance)
      const darker = Math.min(textLuminance, backgroundLuminance)
      lowestContrast = Math.min(lowestContrast, (lighter + 0.05) / (darker + 0.05))
    }
  }
  return lowestContrast
}

/**
 * Measures the lowest contrast ratio between the text of an element and the rendered pixels behind
 * its glyphs, e.g. a background image. Shadows and halos of the text count as background.
 *
 * @param element - Element whose own text is measured. It MUST NOT contain text of other colors.
 * @returns The lowest contrast ratio, from 1 to 21, or `Infinity` if the element shows no glyph.
 */
export async function measureLowestTextContrast(element: Locator): Promise<number> {
  await element.scrollIntoViewIfNeeded()
  const textColor = await element.evaluate((node) => getComputedStyle(node).color)
  const screenshots: TextScreenshots = {
    blackText: await takeScreenshotInColor(element, 'black'),
    whiteText: await takeScreenshotInColor(element, 'white'),
    background: await takeScreenshotInColor(element, 'transparent'),
    textColor,
  }
  return element.page().evaluate(findLowestContrast, screenshots)
}
