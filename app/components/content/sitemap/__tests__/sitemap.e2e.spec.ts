/**
 * Checks the layout of the sitemap of the built site: its entries are targets of at least 44 × 44
 * CSS pixels. Those of the website follow each other without further gaps, also between the levels
 * of the tree, so that the list reads as one compact overview.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { expectEnhancedTargetSize } from '../../../../__tests__/accessibility/target-size'

/**
 * Largest vertical gap in CSS pixels between the targets of two entries that follow each other,
 * which allows for rounding.
 */
const LARGEST_GAP = 1

test('the entries of the sitemap follow each other without gaps between their targets', async ({
  page,
}) => {
  await page.goto('/sitemap')
  const links = await page
    .getByRole('navigation', { name: 'Seitenübersicht' })
    .getByRole('link')
    .all()

  expect(links.length).toBeGreaterThan(1)
  const boxes: ({ y: number; height: number } | null)[] = []
  for (const link of links) {
    await expectEnhancedTargetSize(link)
    boxes.push(await link.boundingBox())
  }
  const gaps = boxes.slice(1).map((box, index) => {
    const previous = boxes[index]
    return Math.round((box?.y ?? 0) - ((previous?.y ?? 0) + (previous?.height ?? 0)))
  })

  expect(gaps.filter((gap) => gap > LARGEST_GAP)).toEqual([])
})

test('the entries of the portals are targets of at least 44 × 44 CSS pixels', async ({ page }) => {
  await page.goto('/sitemap')
  const links = await page
    .getByRole('navigation', { name: 'Interne Portale und Dokumente' })
    .getByRole('link')
    .all()

  expect(links.length).toBeGreaterThan(1)
  for (const link of links) {
    await expectEnhancedTargetSize(link)
  }
})
