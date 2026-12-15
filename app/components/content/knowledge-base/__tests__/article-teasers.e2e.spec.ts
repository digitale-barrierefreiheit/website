/**
 * Checks the overview of the knowledge base on the built site: it introduces every article with a
 * teaser, whose heading links to the article and which leads to the article wherever it is
 * clicked.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'

/**
 * Path of the overview of the knowledge base.
 */
const KNOWLEDGE_BASE_PATH = '/kb'

/**
 * Articles of the knowledge base in the order of their teasers.
 */
const ARTICLES = [
  { title: 'Barrierefreiheit', path: '/kb/accessibility' },
  { title: 'Overlay-Tools sind keine Lösung', path: '/kb/overlay-tools' },
  { title: 'Anbietervergleich', path: '/kb/accessibility-providers' },
] as const

/**
 * Finds the teasers of the articles on the overview of the knowledge base.
 *
 * @param page - Overview of the knowledge base.
 * @returns Locator of the list items with the teasers.
 */
function findTeasers(page: Page): Locator {
  return page
    .getByRole('main')
    .getByRole('listitem')
    .filter({ has: page.getByRole('heading', { level: 2 }) })
}

test('every article has a teaser whose heading links to it', async ({ page }) => {
  await page.goto(KNOWLEDGE_BASE_PATH)

  const headings = findTeasers(page).getByRole('heading', { level: 2 })

  await expect(headings).toHaveText(ARTICLES.map(({ title }) => title))
  for (const [index, { title, path }] of ARTICLES.entries()) {
    await expect(
      headings.nth(index).getByRole('link', { name: title, exact: true }),
    ).toHaveAttribute('href', path)
  }
})

for (const { title, path } of ARTICLES) {
  test(`a click anywhere on the teaser of "${title}" leads to the article`, async ({ page }) => {
    await page.goto(KNOWLEDGE_BASE_PATH, { waitUntil: 'networkidle' })

    const teaser = findTeasers(page).filter({
      has: page.getByRole('link', { name: title, exact: true }),
    })
    await teaser.scrollIntoViewIfNeeded()
    const box = await teaser.boundingBox()
    expect(box).not.toBeNull()

    await page.mouse.click(
      (box?.x ?? 0) + (box?.width ?? 0) - 8,
      (box?.y ?? 0) + (box?.height ?? 0) - 8,
    )

    await expect(page).toHaveURL(path)
  })
}
