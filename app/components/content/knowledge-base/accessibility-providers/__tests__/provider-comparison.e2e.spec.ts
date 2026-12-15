/**
 * Checks the table that compares providers of accessibility audits on the built site: it MUST have
 * a name, every column header MUST stand above its column, and the rating of every answer MUST be
 * perceivable without colors, as WCAG success criteria 1.3.1 Info and Relationships and 1.4.1 Use
 * of Color require. On narrow screens only the table scrolls, in a region that keyboard users can
 * reach, while the criteria stay in view.
 *
 * @module
 */
import { expect, test, type Locator, type Page } from '@playwright/test'

/**
 * Path of the page with the comparison.
 */
const COMPARISON_PATH = '/kb/accessibility-providers'

/**
 * Providers that the table compares, in the order of its columns.
 */
const PROVIDERS = ['Anatom5', 'Digiaccess', 'GSP Software'] as const

/**
 * Provider that the table compares.
 */
type Provider = (typeof PROVIDERS)[number]

/**
 * Screen widths in CSS pixels at which the columns are checked: a desktop screen and a phone,
 * on which the table scrolls horizontally.
 */
const SCREEN_WIDTHS = [1280, 390] as const

/**
 * Answers of the table with the rating that their cell MUST convey in text, or `null` for an
 * answer that is not rated.
 */
const RATED_ANSWERS = [
  {
    criterion: 'Automatische Prüfung',
    provider: 'GSP Software',
    answer: 'Nein',
    rating: 'Bewertung: positiv',
  },
  {
    criterion: 'Preisniveau',
    provider: 'Anatom5',
    answer: 'Auf Anfrage',
    rating: 'Bewertung: eingeschränkt',
  },
  { criterion: 'Preisinfo', provider: 'Digiaccess', answer: 'Nein', rating: 'Bewertung: negativ' },
  { criterion: 'Vollständige Prüfung', provider: 'Anatom5', answer: 'Nicht bekannt', rating: null },
] as const

/**
 * Hint above the table on narrow screens on how to see all its columns.
 */
const SCROLL_HINT = 'Scrollen oder wischen Sie seitlich, um alle Anbieter zu sehen.'

/**
 * Names of the ratings that the legend above the table MUST explain.
 */
const RATING_NAMES = ['positiv', 'eingeschränkt', 'negativ'] as const

/**
 * Finds the comparison table on the current page by its name, which the heading above it gives.
 *
 * @param page - Page with the comparison.
 * @returns Locator of the table.
 */
function findComparisonTable(page: Page): Locator {
  return page.getByRole('table', { name: 'Tabellarische Gegenüberstellung' })
}

/**
 * Finds the region in which the comparison table scrolls on narrow screens.
 *
 * @param page - Page with the comparison.
 * @returns Locator of the region, which the heading above the table names.
 */
function findScrollRegion(page: Page): Locator {
  return page.getByRole('region', { name: 'Tabellarische Gegenüberstellung' })
}

/**
 * Finds the cell of the table with the answer of a provider to a criterion.
 *
 * @param page - Page with the comparison.
 * @param criterion - Name of the criterion, which is the header of the row.
 * @param provider - Provider whose answer the cell contains.
 * @returns Locator of the cell.
 */
function findAnswerCell(page: Page, criterion: string, provider: Provider): Locator {
  return findComparisonTable(page)
    .getByRole('row')
    .filter({ has: page.getByRole('rowheader', { name: criterion, exact: true }) })
    .getByRole('cell')
    .nth(PROVIDERS.indexOf(provider))
}

/**
 * Measures where the cells of a table row start horizontally. Runs in the browser.
 *
 * @param row - Table row whose cells are measured.
 * @returns Distance of the left edge of every cell from the left edge of the viewport, in CSS
 *   pixels, rounded to whole pixels.
 */
function measureCellStarts(row: HTMLTableRowElement): number[] {
  return [...row.cells].map((cell) => Math.round(cell.getBoundingClientRect().left))
}

test('the table names the criteria and the providers in its column headers', async ({ page }) => {
  await page.goto(COMPARISON_PATH)

  await expect(findComparisonTable(page).getByRole('columnheader')).toHaveText([
    'Kriterium',
    ...PROVIDERS,
  ])
})

for (const width of SCREEN_WIDTHS) {
  test.describe(`on a ${width} CSS pixel wide screen`, () => {
    test.use({ viewport: { width, height: 800 } })

    test('every column header stands above its column', async ({ page }) => {
      await page.goto(COMPARISON_PATH)

      const rows = findComparisonTable(page).getByRole('row')
      const headerStarts = await rows.first().evaluate(measureCellStarts)
      const firstAnswerStarts = await rows.nth(1).evaluate(measureCellStarts)

      expect(headerStarts).toEqual(firstAnswerStarts)
    })
  })
}

test.describe('on a 390 CSS pixel wide screen', () => {
  test.use({ viewport: { width: 390, height: 800 } })

  test('only the table scrolls, in a region that keyboard users can reach', async ({ page }) => {
    await page.goto(COMPARISON_PATH)

    const region = findScrollRegion(page)

    await expect(region).toHaveAttribute('tabindex', '0')
    await expect(region.getByRole('table')).toHaveCount(1)
    await expect(region.getByRole('list', { name: 'Bewertung' })).toHaveCount(0)
    expect(await region.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(true)
  })

  test('the criteria stay in view while the table scrolls', async ({ page }) => {
    await page.goto(COMPARISON_PATH)

    const region = findScrollRegion(page)
    const criterion = findComparisonTable(page).getByRole('rowheader').first()
    const regionStart = (await region.boundingBox())?.x

    await region.evaluate((element) => element.scrollTo({ left: element.scrollWidth }))

    expect((await criterion.boundingBox())?.x).toBeCloseTo(regionStart ?? NaN, 0)
  })

  test('a hint explains how to see all providers', async ({ page }) => {
    await page.goto(COMPARISON_PATH)

    await expect(page.getByText(SCROLL_HINT)).toBeVisible()
  })
})

test('wide screens show the whole table without a hint to scroll', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 })
  await page.goto(COMPARISON_PATH)

  const region = findScrollRegion(page)

  expect(await region.evaluate((element) => element.scrollWidth > element.clientWidth)).toBe(false)
  await expect(page.getByText(SCROLL_HINT)).toBeHidden()
})

test('every linked criterion leads to its definition', async ({ page }) => {
  await page.goto(COMPARISON_PATH)

  const criterionLinks = findComparisonTable(page).getByRole('rowheader').getByRole('link')

  expect(await criterionLinks.count()).toBeGreaterThan(0)
  for (const link of await criterionLinks.all()) {
    const target = page.locator((await link.getAttribute('href')) ?? '')

    expect(await target.evaluate((element) => element.tagName)).toBe('DT')
    await expect(target).toHaveText((await link.textContent())?.trim() ?? '')
  }
})

for (const { criterion, provider, answer, rating } of RATED_ANSWERS) {
  test(`the answer of ${provider} to "${criterion}" names its rating in text`, async ({ page }) => {
    await page.goto(COMPARISON_PATH)

    const cell = findAnswerCell(page, criterion, provider)

    if (rating) {
      await expect(cell).toHaveAccessibleName(`${answer} ${rating}`)
      await expect(cell.locator('svg')).toBeVisible()
    } else {
      await expect(cell).toHaveAccessibleName(answer)
      await expect(cell.locator('svg')).toHaveCount(0)
    }
  })
}

test('the legend explains the symbol of every rating', async ({ page }) => {
  await page.goto(COMPARISON_PATH)

  const legend = page.getByRole('list', { name: 'Bewertung' })

  await expect(legend.getByRole('listitem')).toHaveText([...RATING_NAMES])
  for (const item of await legend.getByRole('listitem').all()) {
    await expect(item.locator('svg')).toBeVisible()
  }
})
