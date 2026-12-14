/**
 * Checks that every page of the built site prints its text readable: dark enough for white paper
 * and for every background that the browser prints with background graphics, whichever color
 * scheme the user prefers on the screen.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Lowest contrast ratio that a printed text MAY have against the paper and against a printed
 * background: 7:1, as WCAG success criterion 1.4.6 Contrast (Enhanced) requires it on the screen.
 */
const MINIMUM_CONTRAST = 7

/**
 * Color schemes that a user can prefer on the screen while printing a page.
 */
const COLOR_SCHEMES = ['light', 'dark'] as const

/**
 * Size of an A4 sheet in CSS pixels, on which the pages are printed in the test.
 */
const A4_SHEET = { width: 794, height: 1123 } as const

/**
 * Finds every visible text of the current page whose color has less than a given contrast ratio
 * against white paper or against the nearest background color, which the browser prints with
 * background graphics. Texts that are hidden visually and only read by screen readers are left
 * out. Runs in the browser.
 *
 * @param minimumContrast - Lowest contrast ratio that a text MAY have.
 * @returns Descriptions of the texts in document order, e.g.
 *   `h1: Wissenswertes (rgb(0, 0, 0) on rgb(26, 27, 29))`.
 */
function findTextsHardToReadOnPaper(minimumContrast: number): string[] {
  const canvas = new OffscreenCanvas(1, 1)
  const context = canvas.getContext('2d', {
    willReadFrequently: true,
  }) as OffscreenCanvasRenderingContext2D

  /**
   * Paints a color on a pixel of the canvas.
   *
   * @param color - CSS color value, e.g. `rgba(0, 0, 0, 0)`.
   * @param paper - CSS color value of the paper beneath, or `transparent` for none.
   * @returns Red, green, blue and alpha value of the pixel from 0 to 255.
   */
  function paint(color: string, paper: string): number[] {
    context.clearRect(0, 0, 1, 1)
    for (const layer of [paper, color]) {
      context.fillStyle = layer
      context.fillRect(0, 0, 1, 1)
    }
    return [...context.getImageData(0, 0, 1, 1).data]
  }

  /**
   * Calculates the relative luminance of a color printed on white paper, as WCAG defines it.
   *
   * @param color - CSS color value.
   * @returns Relative luminance from 0 for black to 1 for white.
   */
  function relativeLuminanceOnPaper(color: string): number {
    const [red, green, blue] = paint(color, 'white').map((value) => {
      const channel = value / 255
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    }) as [number, number, number]
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue
  }

  /**
   * Calculates the contrast ratio of two colors printed on white paper, as WCAG defines it.
   *
   * @param foreground - CSS color value of the text.
   * @param background - CSS color value of the background.
   * @returns Contrast ratio from 1 to 21.
   */
  function contrast(foreground: string, background: string): number {
    const luminances = [relativeLuminanceOnPaper(foreground), relativeLuminanceOnPaper(background)]
    return (Math.max(...luminances) + 0.05) / (Math.min(...luminances) + 0.05)
  }

  /**
   * Finds the background color that the browser prints behind an element with background
   * graphics: the background color of the element or of its nearest ancestor that has one.
   *
   * @param element - Element of a text.
   * @returns CSS color value of the background, `white` for the paper if no element has one.
   */
  function findPrintedBackground(element: Element): string {
    for (let ancestor: Element | null = element; ancestor; ancestor = ancestor.parentElement) {
      const background = getComputedStyle(ancestor).backgroundColor
      if (paint(background, 'transparent')[3]! > 0) {
        return background
      }
    }
    return 'white'
  }

  /**
   * Tells whether an element is printed: rendered and larger than the one CSS pixel to which
   * visually hidden texts for screen readers are shrunk.
   *
   * @param element - Element of a text.
   * @returns `true` if the element is printed.
   */
  function isPrinted(element: Element): boolean {
    const box = element.getBoundingClientRect()
    return element.checkVisibility() && box.width > 1 && box.height > 1
  }

  const hardToReadTexts: string[] = []
  const textNodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  for (let node = textNodes.nextNode(); node; node = textNodes.nextNode()) {
    const element = node.parentElement
    const content = node.textContent?.trim()
    if (element && content && isPrinted(element)) {
      const color = getComputedStyle(element).color
      const background = findPrintedBackground(element)
      if (Math.min(contrast(color, 'white'), contrast(color, background)) < minimumContrast) {
        hardToReadTexts.push(
          `${element.tagName.toLowerCase()}: ${content.slice(0, 40)} (${color} on ${background})`,
        )
      }
    }
  }
  return hardToReadTexts
}

test.use({ viewport: A4_SHEET })

for (const colorScheme of COLOR_SCHEMES) {
  test.describe(`with a preferred ${colorScheme} color scheme`, () => {
    test.use({ colorScheme })

    for (const path of TEST_URLS) {
      test(`${path} prints every text with a contrast of at least ${MINIMUM_CONTRAST}:1`, async ({
        page,
      }) => {
        const response = await page.goto(path, { waitUntil: 'networkidle' })
        expect(response?.status()).toBe(200)
        await page.emulateMedia({ media: 'print' })

        const hardToReadTexts = await page.evaluate(findTextsHardToReadOnPaper, MINIMUM_CONTRAST)

        expect(hardToReadTexts).toEqual([])
      })
    }
  })
}
