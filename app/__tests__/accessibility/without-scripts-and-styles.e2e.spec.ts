/**
 * Checks every page of the built site without JavaScript and without styles, as text browsers,
 * braille readers and people with their own style sheets get it. Every page shows the same text
 * without JavaScript as with it, because JavaScript may only enhance the page. Without styles, its
 * symbols and icons keep the size of a symbol instead of filling the screen.
 *
 * The photos on the home page are left out of the prerendered page on purpose, because they are
 * not needed to understand the text; they have no text that this test could miss.
 *
 * @module
 */
import { expect, test, type BrowserContext, type Page } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Desktop screen, on which every page shows all of its text with and without JavaScript.
 */
const WIDE_VIEWPORT = { width: 1280, height: 720 }

/**
 * Largest width and height of a symbol or icon without styles in CSS pixels: three times the
 * default font size.
 */
const LARGEST_SYMBOL_SIZE = 48

/**
 * Style sheets, style elements and style attributes in the HTML of a page.
 */
const STYLES_IN_HTML =
  /<style\b[\s\S]*?<\/style>|<link\b[^>]*\brel="stylesheet"[^>]*>|\sstyle="[^"]*"/g

/**
 * Reads the text that a page shows outside of live regions, whose announcements depend on
 * JavaScript.
 *
 * @param page - Page whose text is read.
 * @returns The visible text of the page with its white space collapsed.
 */
async function readVisibleText(page: Page): Promise<string> {
  return page.evaluate(() => {
    document.querySelectorAll('[aria-live]').forEach((liveRegion) => liveRegion.remove())
    return document.body.innerText.replace(/\s+/g, ' ').trim()
  })
}

/**
 * Makes a browser context load every page without its styles.
 *
 * @param context - Browser context whose pages are loaded without styles.
 */
async function removeStyles(context: BrowserContext): Promise<void> {
  await context.route('**/*', async (route) => {
    const resourceType = route.request().resourceType()
    if (resourceType === 'stylesheet') {
      await route.abort()
    } else if (resourceType === 'document') {
      const response = await route.fetch()
      const html = (await response.text()).replace(STYLES_IN_HTML, '')
      await route.fulfill({ response, body: html })
    } else {
      await route.continue()
    }
  })
}

test.use({ viewport: WIDE_VIEWPORT })

for (const path of TEST_URLS) {
  test(`${path} shows the same text without JavaScript as with it`, async ({ browser, page }) => {
    await page.goto(path, { waitUntil: 'networkidle' })
    const textWithJavaScript = await readVisibleText(page)
    const contextWithoutJavaScript = await browser.newContext({
      javaScriptEnabled: false,
      viewport: WIDE_VIEWPORT,
    })
    const pageWithoutJavaScript = await contextWithoutJavaScript.newPage()
    await pageWithoutJavaScript.goto(path)

    expect(await readVisibleText(pageWithoutJavaScript)).toBe(textWithJavaScript)

    await contextWithoutJavaScript.close()
  })

  test(`${path} keeps its symbols small without styles`, async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: WIDE_VIEWPORT })
    await removeStyles(context)
    const page = await context.newPage()
    await page.goto(path)

    const oversizedSymbols = await page.locator('svg').evaluateAll(
      (symbols, largestSize) =>
        symbols
          .map((symbol) => symbol.getBoundingClientRect())
          .filter(({ width, height }) => width > largestSize || height > largestSize)
          .map(({ width, height }) => `${Math.round(width)} × ${Math.round(height)}`),
      LARGEST_SYMBOL_SIZE,
    )

    expect(oversizedSymbols).toEqual([])

    await context.close()
  })
}
