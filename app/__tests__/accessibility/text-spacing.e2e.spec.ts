/**
 * Checks that every page of the built site stays usable when the user increases the spacing of the
 * text as far as WCAG success criterion 1.4.12 Text Spacing requires: no text is cut off, and the
 * page does not scroll sideways, neither on a wide screen nor on a 320 CSS pixel narrow one.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Style sheet with the text spacing of WCAG success criterion 1.4.12, in multiples of the font size:
 * a line height of 1.5, a spacing of 2 after paragraphs, a letter spacing of 0.12 and a word spacing
 * of 0.16.
 */
const INCREASED_TEXT_SPACING = `
  * {
    line-height: 1.5 !important;
    letter-spacing: 0.12em !important;
    word-spacing: 0.16em !important;
  }

  p {
    margin-bottom: 2em !important;
  }
`

/**
 * Screen widths in CSS pixels at which the text spacing is increased: the 320 CSS pixel wide screen
 * of WCAG success criterion 1.4.10 Reflow and a laptop screen.
 */
const SCREEN_WIDTHS = [320, 1280] as const

/**
 * Finds the elements of the current page that cut off their content: they hide what overflows them,
 * and their content is larger than they are. Texts that are shrunk to one CSS pixel to be read by
 * screen readers only are left out. Runs in the browser.
 *
 * @returns Tag name, beginning of the text and sizes of every element that cuts off its content,
 *   e.g. `h3: Verstehen (96 × 60 in 96 × 48)`.
 */
function findElementsCuttingOffContent(): string[] {
  return [...document.body.querySelectorAll('*')]
    .filter((element) => {
      const style = getComputedStyle(element)
      const hidesOverflow = /hidden|clip/.test(`${style.overflowX} ${style.overflowY}`)
      const isScreenReaderText = element.clientWidth <= 1 || element.clientHeight <= 1
      const overflows =
        element.scrollWidth > element.clientWidth + 1 ||
        element.scrollHeight > element.clientHeight + 1
      return element.checkVisibility() && hidesOverflow && !isScreenReaderText && overflows
    })
    .map((element) => {
      const text = element.textContent?.trim().replace(/\s+/g, ' ').slice(0, 40)
      const sizes = `${element.scrollWidth} × ${element.scrollHeight} in ${element.clientWidth} × ${element.clientHeight}`
      return `${element.tagName.toLowerCase()}: ${text} (${sizes})`
    })
}

for (const width of SCREEN_WIDTHS) {
  test.describe(`on a ${width} CSS pixel wide screen`, () => {
    test.use({ viewport: { width, height: 800 } })

    for (const path of TEST_URLS) {
      test(`${path} stays usable with increased text spacing`, async ({ page }) => {
        const response = await page.goto(path, { waitUntil: 'networkidle' })
        expect(response?.status()).toBe(200)
        await page.addStyleTag({ content: INCREASED_TEXT_SPACING })

        expect(await page.evaluate(findElementsCuttingOffContent), 'cut off content').toEqual([])
        expect(
          await page.evaluate(() => document.documentElement.scrollWidth),
          'page width',
        ).toBeLessThanOrEqual(width)
      })
    }
  })
}
