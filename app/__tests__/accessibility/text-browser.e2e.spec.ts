/**
 * Checks every page of the built site in the text browser Lynx, which some blind people read with
 * a braille display. Lynx shows the prerendered HTML without styles and scripts, so the page has to
 * make sense as plain text: it starts with the skip link, shows its main heading, offers no control
 * that only works with JavaScript, no image without a text alternative and no character reference
 * that was not resolved.
 *
 * Lynx MUST be installed (`sudo apt-get install lynx`); the devcontainer and the CI workflow
 * install it. Optical separators such as the thousands separator and the gender colon are drawn by
 * CSS on purpose and are therefore missing in Lynx, as AGENTS.md describes.
 *
 * @module
 */
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Runs a program and resolves with its output.
 */
const runProgram = promisify(execFile)

/**
 * Text that the skip link at the start of every page reads.
 */
const SKIP_LINK_TEXT = 'Zum Inhalt springen'

/**
 * How Lynx shows a button, a control that does nothing without JavaScript on this website.
 */
const BUTTON_PLACEHOLDER = /\((?:BUTTON|submit)\)/i

/**
 * How Lynx shows an image without a text alternative: a placeholder or the name of its file.
 */
const IMAGE_PLACEHOLDER = /\[(?:IMG|INLINE|LINK|[\w.-]+\.(?:avif|gif|jpe?g|png|svg|webp))\]/i

/**
 * Character reference, such as `&auml;`, that the page shows as text instead of the character.
 */
const UNRESOLVED_CHARACTER_REFERENCE = /&(?:[a-z]+|#x?[\da-f]+);/i

/**
 * Soft hyphen, which only marks where a word may break. Lynx leaves it out of every word that it
 * does not break, as browsers do.
 */
const SOFT_HYPHEN = '\u00AD'

/**
 * Reads a page of the built site the way a user of Lynx does.
 *
 * @param url - Absolute URL of the page.
 * @returns The page as Lynx renders it as text, without the list of link targets.
 * @throws If Lynx is not installed or cannot load the page.
 */
async function readWithLynx(url: string): Promise<string> {
  const { stdout } = await runProgram('lynx', [
    '-dump',
    '-nolist',
    '-display_charset=utf-8',
    '-width=80',
    url,
  ])
  return stdout
}

for (const path of TEST_URLS) {
  test.describe(`${path} in a text browser`, () => {
    /** The page as Lynx shows it, read once before the tests of the page. */
    let pageText = ''

    test.beforeAll(async ({ baseURL }) => {
      pageText = await readWithLynx(new URL(path, baseURL).href)
    })

    test('starts with the skip link', () => {
      const firstLine = pageText.split('\n').find((line) => line.trim() !== '')

      expect(firstLine?.trim()).toBe(SKIP_LINK_TEXT)
    })

    test('shows its main heading', async ({ page }) => {
      await page.goto(path)
      const mainHeading = (await page.getByRole('heading', { level: 1 }).innerText()).replaceAll(
        SOFT_HYPHEN,
        '',
      )

      expect(pageText.replace(/\s+/g, ' ')).toContain(mainHeading.replace(/\s+/g, ' '))
    })

    test('offers no control that only works with JavaScript', () => {
      expect(pageText).not.toMatch(BUTTON_PLACEHOLDER)
    })

    test('shows no image without a text alternative', () => {
      expect(pageText).not.toMatch(IMAGE_PLACEHOLDER)
    })

    test('shows characters instead of character references', () => {
      expect(pageText).not.toMatch(UNRESOLVED_CHARACTER_REFERENCE)
    })
  })
}
