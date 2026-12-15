/**
 * Checks that the pages of the built site keep words whole on screens of every width: a word that
 * does not fit into the rest of a line moves to the next line as a whole. Words broken apart, such as
 * "Inklu-sion" by automatic hyphenation or "Kontrastanpassun-g" at any letter, are hard to read.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Screen widths in CSS pixels at which the words are checked: the 320 CSS pixel wide screen of WCAG
 * success criterion 1.4.10 Reflow and the smallest width of each breakpoint of Tailwind CSS up to
 * `xl`, where its layout leaves the least room for words.
 */
const SCREEN_WIDTHS = [320, 640, 768, 1024, 1280] as const

/**
 * Finds the elements of the current page that switch on automatic hyphenation. The test browser has
 * no German hyphenation dictionary and would not show the hyphens, so the CSS property is checked
 * instead of the rendered text. Runs in the browser.
 *
 * @returns Tag name and beginning of the text of every element that switches on `hyphens: auto`.
 */
function findAutomaticallyHyphenatedElements(): string[] {
  /**
   * Tells whether automatic hyphenation is switched on for an element.
   *
   * @param element - Element to check, or `null` above the root element.
   * @returns `true` if the element hyphenates words automatically.
   */
  function isHyphenated(element: Element | null): boolean {
    return element !== null && getComputedStyle(element).hyphens === 'auto'
  }

  return [...document.body.querySelectorAll('*')]
    .filter((element) => isHyphenated(element) && !isHyphenated(element.parentElement))
    .map(
      (element) => `${element.tagName.toLowerCase()}: ${element.textContent?.trim().slice(0, 40)}`,
    )
}

/**
 * Finds the words on the current page that are broken apart across two lines anywhere but after a
 * hyphen or dash of their own, e.g. "Parkinson-Krankheit". Runs in the browser.
 *
 * @returns Tag name of the element of every broken word and the word with a vertical bar at the
 *   break, e.g. `h3: Kontrastanpassun|g`.
 */
function findBrokenWords(): string[] {
  /**
   * Characters after which a word may continue on the next line: hyphen-minus, soft hyphen, hyphen,
   * en dash and em dash.
   */
  const BREAK_CHARACTERS = /[-­‐–—]/

  /**
   * Finds the box of the glyph of a character. Its bounding box is not enough: a character that
   * follows a line break at a soft hyphen also has the box of the hyphen that the browser shows at
   * the end of the line before.
   *
   * @param range - Range that contains exactly the character.
   * @returns The box of the glyph of the character.
   */
  function findGlyphBox(range: Range): DOMRect {
    const boxes = range.getClientRects()
    return boxes[boxes.length - 1] ?? range.getBoundingClientRect()
  }

  /**
   * Finds where a word of a text node continues on the next line.
   *
   * @param text - Text node that contains the word.
   * @param start - Offset of the word in the text node.
   * @param length - Number of characters of the word.
   * @returns Index of the first character of the word on the next line, or 0 if the whole word is
   *   on one line.
   */
  function findLineBreakInWord(text: Text, start: number, length: number): number {
    const range = document.createRange()
    range.setStart(text, start)
    range.setEnd(text, start + length)
    if (range.getClientRects().length < 2) {
      return 0
    }
    range.setEnd(text, start + 1)
    const firstLineTop = range.getBoundingClientRect().top
    for (let index = 1; index < length; index++) {
      range.setStart(text, start + index)
      range.setEnd(text, start + index + 1)
      const character = findGlyphBox(range)
      if (character.top > firstLineTop + character.height / 2) {
        return index
      }
    }
    return 0
  }

  const brokenWords: string[] = []
  const textNodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  for (let node = textNodes.nextNode(); node; node = textNodes.nextNode()) {
    const text = node as Text
    const element = text.parentElement
    if (!element?.checkVisibility()) {
      continue
    }
    for (const word of text.data.matchAll(/\S+/g)) {
      const breakIndex = findLineBreakInWord(text, word.index, word[0].length)
      if (breakIndex > 0 && !BREAK_CHARACTERS.test(word[0].charAt(breakIndex - 1))) {
        const tagName = element.tagName.toLowerCase()
        brokenWords.push(`${tagName}: ${word[0].slice(0, breakIndex)}|${word[0].slice(breakIndex)}`)
      }
    }
  }
  return brokenWords
}

for (const width of SCREEN_WIDTHS) {
  test.describe(`on a ${width} CSS pixel wide screen`, () => {
    test.use({ viewport: { width, height: 800 } })

    for (const path of TEST_URLS) {
      test(`${path} keeps every word whole`, async ({ page }) => {
        const response = await page.goto(path, { waitUntil: 'networkidle' })
        expect(response?.status()).toBe(200)
        await page.evaluate(async () => {
          await document.fonts.ready
        })

        expect
          .soft(await page.evaluate(findAutomaticallyHyphenatedElements), 'automatic hyphenation')
          .toEqual([])
        expect(await page.evaluate(findBrokenWords), 'words broken apart').toEqual([])
      })
    }
  })
}
