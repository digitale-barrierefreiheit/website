/**
 * Checks that every link on every page of the built site is named after its destination, so that
 * it makes sense on its own, e.g. in the list of links of a screen reader or on a braille display,
 * as WCAG success criterion 2.4.9 Link Purpose (Link Only) requires.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Link texts that say nothing about the destination of a link, in lowercase.
 */
const MEANINGLESS_LINK_TEXTS = [
  'hier',
  'hier klicken',
  'klick hier',
  'link',
  'mehr',
  'mehr erfahren',
  'weiter',
  'weiterlesen',
] as const

for (const path of TEST_URLS) {
  test(`${path} names every link after its destination`, async ({ page }) => {
    await page.goto(path)
    const linkNames = await page
      .getByRole('link')
      .evaluateAll((links) => links.map((link) => link.textContent?.trim().toLowerCase() ?? ''))

    expect(
      linkNames.filter((name) => (MEANINGLESS_LINK_TEXTS as readonly string[]).includes(name)),
    ).toEqual([])
  })
}
