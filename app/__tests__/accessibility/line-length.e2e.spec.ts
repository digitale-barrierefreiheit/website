/**
 * Checks that running text on every page of the built site has lines of at most 80 characters, as
 * WCAG success criterion 1.4.8 Visual Presentation of level AAA requires. Long lines make it hard
 * to find the start of the next line, especially for people with dyslexia or low vision.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Most characters that a line of running text may hold.
 */
const LONGEST_LINE = 80

/**
 * Wide screens, on which text has the most room.
 */
const WIDE_VIEWPORTS = [
  { width: 1280, height: 800 },
  { width: 1920, height: 1080 },
] as const

/**
 * Elements of the main content that hold running text.
 */
const RUNNING_TEXT = 'main p, main li, main dd, main blockquote, main figcaption'

for (const viewport of WIDE_VIEWPORTS) {
  test.describe(`on a ${viewport.width} CSS pixel wide screen`, () => {
    test.use({ viewport })

    for (const path of TEST_URLS) {
      test(`${path} has lines of running text of at most ${LONGEST_LINE} characters`, async ({
        page,
      }) => {
        await page.goto(path, { waitUntil: 'networkidle' })

        const lineLengths = await page.locator(RUNNING_TEXT).evaluateAll((elements) => {
          const countedTextNodes = new Set<Node>()
          const charactersByLine = new Map<string, number>()
          for (const element of elements) {
            const column = Math.round(element.getBoundingClientRect().left)
            const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT)
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
              if (countedTextNodes.has(node)) continue
              countedTextNodes.add(node)
              const range = document.createRange()
              for (let offset = 0; offset < (node.textContent ?? '').length; offset++) {
                range.setStart(node, offset)
                range.setEnd(node, offset + 1)
                const { width, bottom } = range.getBoundingClientRect()
                if (width === 0) continue
                const line = `${Math.round(bottom + window.scrollY)}@${column}`
                charactersByLine.set(line, (charactersByLine.get(line) ?? 0) + 1)
              }
            }
          }
          return [...charactersByLine.values()]
        })

        expect(lineLengths.filter((characters) => characters > LONGEST_LINE)).toEqual([])
      })
    }
  })
}
