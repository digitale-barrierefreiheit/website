/**
 * Checks the metadata that search engines and social networks read on every page of the built
 * site: the canonical address, under which search engines index the page; a description of its own,
 * which they show below its title; and the preview of shared links with the title, the description
 * and an image with its text alternative. The metadata is checked in the prerendered pages without
 * JavaScript, as crawlers read them, and once more after the scripts have run and after following a
 * link, as crawlers that run scripts read them.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { SITE_NAME, SITE_ORIGIN, toCanonicalUrl } from '../../site'
import { TEST_URLS } from '../routes'
import { followLinkWithoutReload } from './client-side-navigation'
import { readElements, readPrerenderedElements } from './page-elements'

/**
 * Fewest characters of a description that sums up a page.
 */
const SHORTEST_DESCRIPTION = 50

/**
 * Most characters of a description that search engines show without cutting it off.
 */
const LONGEST_DESCRIPTION = 160

/**
 * Most characters of a text alternative, which fit on one line of a braille display with 80 cells.
 */
const LONGEST_TEXT_ALTERNATIVE = 80

/**
 * Size of the preview image of shared links in pixels, which social networks show in full width.
 */
const PREVIEW_IMAGE_SIZE = { width: 1200, height: 630 } as const

/**
 * Selector of the elements that hold the metadata of a page: its title, its canonical address and
 * its meta elements.
 */
const METADATA_SELECTOR = 'title, link[rel="canonical"], meta[name], meta[property]'

/**
 * Accessible name of the primary navigation.
 */
const PRIMARY_NAVIGATION_NAME = 'Hauptnavigation'

/**
 * Reads the content of a meta element of the current page.
 *
 * @param page - Page with the meta element.
 * @param name - Value of the `name` or `property` attribute of the element, e.g. `og:title`.
 * @returns The content of the element, or `null` if the page has none or several such elements.
 */
async function readMetaContent(page: Page, name: string): Promise<string | null> {
  const elements = page.locator(`meta[name="${name}"], meta[property="${name}"]`)
  return (await elements.count()) === 1 ? elements.getAttribute('content') : null
}

/**
 * Reads the contents of several meta elements of the current page.
 *
 * @param page - Page with the meta elements.
 * @param names - Values of the `name` or `property` attributes of the elements.
 * @returns The content of each element by its name, `null` for a missing or repeated element.
 */
async function readMetaContents(
  page: Page,
  names: readonly string[],
): Promise<Record<string, string | null>> {
  const entries = []
  for (const name of names) {
    entries.push([name, await readMetaContent(page, name)] as const)
  }
  return Object.fromEntries(entries)
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  for (const path of TEST_URLS) {
    test(`${path} names its canonical address`, async ({ page }) => {
      await page.goto(path)

      const canonicalLinks = page.locator('link[rel="canonical"]')

      await expect(canonicalLinks).toHaveCount(1)
      await expect(canonicalLinks).toHaveAttribute('href', toCanonicalUrl(path))
    })

    test(`${path} sums itself up in ${SHORTEST_DESCRIPTION} to ${LONGEST_DESCRIPTION} characters`, async ({
      page,
    }) => {
      await page.goto(path)

      const description = (await readMetaContent(page, 'description')) ?? ''

      expect(description.length).toBeGreaterThanOrEqual(SHORTEST_DESCRIPTION)
      expect(description.length).toBeLessThanOrEqual(LONGEST_DESCRIPTION)
    })

    test(`${path} previews shared links with its title, description and canonical address`, async ({
      page,
    }) => {
      await page.goto(path)

      const expectedPreview = {
        'og:type': 'website',
        'og:site_name': SITE_NAME,
        'og:locale': 'de_DE',
        'og:title': await page.title(),
        'og:description': await readMetaContent(page, 'description'),
        'og:url': toCanonicalUrl(path),
        'twitter:card': 'summary_large_image',
      }

      expect(await readMetaContents(page, Object.keys(expectedPreview))).toEqual(expectedPreview)
    })

    test(`${path} previews shared links with an image and its text alternative`, async ({
      page,
    }) => {
      await page.goto(path)

      const image = await readMetaContents(page, [
        'og:image',
        'og:image:type',
        'og:image:width',
        'og:image:height',
        'og:image:alt',
        'twitter:image:alt',
      ])
      const textAlternative = image['og:image:alt'] ?? ''

      expect(image['og:image']).toMatch(new RegExp(`^${SITE_ORIGIN.replaceAll('.', '\\.')}/`))
      expect(image).toMatchObject({
        'og:image:type': 'image/jpeg',
        'og:image:width': String(PREVIEW_IMAGE_SIZE.width),
        'og:image:height': String(PREVIEW_IMAGE_SIZE.height),
        'twitter:image:alt': textAlternative,
      })
      expect(textAlternative.length).toBeGreaterThan(0)
      expect(textAlternative.length).toBeLessThanOrEqual(LONGEST_TEXT_ALTERNATIVE)
    })
  }

  test('every page has a description of its own', async ({ page }) => {
    const descriptions = new Set<string | null>()
    for (const path of TEST_URLS) {
      await page.goto(path)
      descriptions.add(await readMetaContent(page, 'description'))
    }

    expect(descriptions.size).toBe(TEST_URLS.length)
  })
})

test.describe('with JavaScript', () => {
  for (const path of TEST_URLS) {
    test(`${path} keeps the metadata of the prerendered page when its scripts run`, async ({
      page,
      request,
    }) => {
      const prerenderedMetadata = await readPrerenderedElements(
        page,
        request,
        path,
        METADATA_SELECTOR,
      )

      await page.goto(path, { waitUntil: 'networkidle' })

      expect(await readElements(page, METADATA_SELECTOR)).toEqual(prerenderedMetadata)
    })
  }

  test('following a link replaces the metadata with that of the page it leads to', async ({
    page,
    request,
  }) => {
    const metadataOfTarget = await readPrerenderedElements(page, request, '/kb', METADATA_SELECTOR)
    await page.goto('/', { waitUntil: 'networkidle' })

    await followLinkWithoutReload(
      page
        .getByRole('navigation', { name: PRIMARY_NAVIGATION_NAME })
        .getByRole('link', { name: 'Wissenswertes' }),
    )

    await expect.poll(() => readElements(page, METADATA_SELECTOR)).toEqual(metadataOfTarget)
  })

  test('the preview image of shared links has the size that the pages state', async ({ page }) => {
    await page.goto('/')
    const imageUrl = (await readMetaContent(page, 'og:image')) ?? ''

    await page.goto(new URL(imageUrl).pathname)
    const size = await page.locator('img').evaluate((image: HTMLImageElement) => ({
      width: image.naturalWidth,
      height: image.naturalHeight,
    }))

    expect(size).toEqual(PREVIEW_IMAGE_SIZE)
  })
})
