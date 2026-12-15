/**
 * Checks the overview of the knowledge base on the built site: it introduces every article with a
 * teaser, whose heading links to the article and which leads to the article wherever it is
 * clicked. Under the pointer, the image of a teaser zooms in slightly, unless the user prefers
 * reduced motion.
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

/**
 * Motion preferences of the user, each with whether the image of a teaser zooms in under the
 * pointer: only when the user does not prefer reduced motion.
 */
const MOTION_PREFERENCES = [
  { reducedMotion: 'no-preference', zoomsIn: true },
  { reducedMotion: 'reduce', zoomsIn: false },
] as const

/**
 * Measures how much wider an image is shown than at rest, after its running transitions ended.
 *
 * @param image - Locator of the image.
 * @param widthAtRest - Width of the image at rest in CSS pixels.
 * @returns The ratio of the current to the resting width, e.g. 1.04 for an image zoomed by 4 %.
 */
async function measureZoom(image: Locator, widthAtRest: number): Promise<number> {
  await image.evaluate((element) =>
    Promise.all(element.getAnimations().map((animation) => animation.finished)),
  )
  return ((await image.boundingBox())?.width ?? 0) / widthAtRest
}

for (const { reducedMotion, zoomsIn } of MOTION_PREFERENCES) {
  test.describe(`with the motion preference "${reducedMotion}"`, () => {
    test.use({ reducedMotion })

    test(`the image of a teaser ${zoomsIn ? 'zooms in' : 'keeps still'} under the pointer`, async ({
      page,
    }) => {
      await page.goto(KNOWLEDGE_BASE_PATH, { waitUntil: 'networkidle' })
      const teaser = findTeasers(page).first()
      const image = teaser.locator('img')
      await teaser.scrollIntoViewIfNeeded()
      const widthAtRest = (await image.boundingBox())?.width ?? 0

      await teaser.hover()

      if (zoomsIn) {
        await expect.poll(() => measureZoom(image, widthAtRest)).toBeGreaterThan(1.02)
      } else {
        expect(await measureZoom(image, widthAtRest)).toBe(1)
      }
    })
  })
}
