/**
 * Checks that every page of the built site shows its text in a readable size: no text is smaller
 * than the default font size of browsers, and every text grows with the font size that the user
 * sets in the browser, as WCAG success criterion 1.4.4 Resize Text expects.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Default font size of browsers in CSS pixels, which is also the smallest font size that a text of
 * the pages MAY have.
 */
const DEFAULT_FONT_SIZE = 16

/**
 * Factor by which the user enlarges the font size in the browser in the test: 200 %, the
 * enlargement that WCAG success criterion 1.4.4 Resize Text names.
 */
const ENLARGEMENT = 2

/**
 * Screen widths in CSS pixels at which the font sizes are checked: a narrow and a wide screen.
 */
const SCREEN_WIDTHS = [320, 1280] as const

/**
 * Height of the screen in CSS pixels.
 */
const SCREEN_HEIGHT = 800

/**
 * Visible text of a page with its font size.
 */
interface SizedText {
  /** Tag name of the element of the text and the beginning of the text, e.g. `p: Digitale`. */
  text: string
  /** Font size of the text in CSS pixels. */
  fontSize: number
}

/**
 * Finds every visible text of the current page with its font size. Texts that are hidden visually
 * and only read by screen readers are left out. Runs in the browser.
 *
 * @returns The texts in document order.
 */
function findVisibleTexts(): SizedText[] {
  /**
   * Tells whether an element is shown on the screen: rendered and larger than the one CSS pixel to
   * which visually hidden texts for screen readers are shrunk.
   *
   * @param element - Element of a text.
   * @returns `true` if the element is shown on the screen.
   */
  function isShownOnScreen(element: Element): boolean {
    const box = element.getBoundingClientRect()
    return element.checkVisibility() && box.width > 1 && box.height > 1
  }

  const texts: SizedText[] = []
  const textNodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  for (let node = textNodes.nextNode(); node; node = textNodes.nextNode()) {
    const element = node.parentElement
    const content = node.textContent?.trim()
    if (element && content && isShownOnScreen(element)) {
      texts.push({
        text: `${element.tagName.toLowerCase()}: ${content.slice(0, 40)}`,
        fontSize: parseFloat(getComputedStyle(element).fontSize),
      })
    }
  }
  return texts
}

/**
 * Describes a text with its font size for the message of a failing test.
 *
 * @param text - Text with its font size.
 * @returns The text followed by its font size, e.g. `p: Digitale (15px)`.
 */
function describeText(text: SizedText): string {
  return `${text.text} (${text.fontSize}px)`
}

/**
 * Enlarges the font size in the browser by {@link ENLARGEMENT}, as a user does in the settings of
 * Chromium, and widens the screen by the same factor. The layout of the page then stays the same,
 * because its breakpoints are set in rem and grow with the font size.
 *
 * @param page - Page whose browser gets the larger font size.
 * @param width - Width of the screen in CSS pixels before the enlargement.
 */
async function enlargeFontSize(page: Page, width: number): Promise<void> {
  const session = await page.context().newCDPSession(page)
  await session.send('Page.setFontSizes', {
    fontSizes: { standard: ENLARGEMENT * DEFAULT_FONT_SIZE },
  })
  await page.setViewportSize({ width: ENLARGEMENT * width, height: ENLARGEMENT * SCREEN_HEIGHT })
}

for (const width of SCREEN_WIDTHS) {
  test.describe(`on a ${width} CSS pixel wide screen`, () => {
    test.use({ viewport: { width, height: SCREEN_HEIGHT } })

    for (const path of TEST_URLS) {
      test(`${path} shows no text smaller than ${DEFAULT_FONT_SIZE} CSS pixels`, async ({
        page,
      }) => {
        const response = await page.goto(path, { waitUntil: 'networkidle' })
        expect(response?.status()).toBe(200)

        const smallTexts = (await page.evaluate(findVisibleTexts)).filter(
          (text) => text.fontSize < DEFAULT_FONT_SIZE,
        )

        expect(smallTexts.map(describeText)).toEqual([])
      })

      test(`${path} enlarges every text with the font size of the browser`, async ({ page }) => {
        const response = await page.goto(path, { waitUntil: 'networkidle' })
        expect(response?.status()).toBe(200)
        const textsInDefaultSize = await page.evaluate(findVisibleTexts)

        await enlargeFontSize(page, width)
        const enlargedTexts = await page.evaluate(findVisibleTexts)

        expect(enlargedTexts.map((text) => text.text)).toEqual(
          textsInDefaultSize.map((text) => text.text),
        )
        const textsNotEnlarged = textsInDefaultSize.filter(
          (text, index) =>
            Math.abs(enlargedTexts[index]!.fontSize - ENLARGEMENT * text.fontSize) > 0.1,
        )
        expect(textsNotEnlarged.map(describeText)).toEqual([])
      })
    }
  })
}
