/**
 * Checks the structured data of the built site, from which search engines learn who runs the
 * website and where a page lies in it. The data must agree with what the pages show: with the
 * provider identification in the footer and in the legal notice, with the social media links in the
 * footer and with the breadcrumb navigation. It is checked in the prerendered pages without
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
 * Node of structured data, as far as the tests need it.
 */
interface StructuredDataNode {
  /** Type of schema.org. */
  '@type': string
  /** Identifier by which other nodes refer to the node. */
  '@id'?: string
  /** Further properties by their names in schema.org. */
  [property: string]: unknown
}

/**
 * The association in the structured data, as far as the tests need it.
 */
interface Organization extends StructuredDataNode {
  /** Name of the association. */
  name: string
  /** Address of the home page. */
  url: string
  /** Absolute address of the logo. */
  logo: string
  /** E-mail address. */
  email: string
  /** Telephone number in international format. */
  telephone: string
  /** Postal address. */
  address: {
    /** Number of the post office box. */
    postOfficeBoxNumber: string
    /** Postal code. */
    postalCode: string
    /** Town. */
    addressLocality: string
  }
  /** Entry of the association in the register of associations. */
  identifier: {
    /** Register with its court, e.g. `Vereinsregister des Amtsgerichts Nürnberg`. */
    propertyID: string
    /** Register number. */
    value: string
  }
  /** Addresses of the profiles of the association on social media. */
  sameAs: string[]
}

/**
 * Accessible name of the breadcrumb navigation.
 */
const BREADCRUMB_NAVIGATION_NAME = 'Du bist hier'

/**
 * Accessible name of the primary navigation.
 */
const PRIMARY_NAVIGATION_NAME = 'Hauptnavigation'

/**
 * Selector of the script elements that hold structured data in JSON-LD.
 */
const STRUCTURED_DATA_SELECTOR = 'script[type="application/ld+json"]'

test.use({ javaScriptEnabled: false })

/**
 * Reads all nodes of structured data in JSON-LD on the current page.
 *
 * @param page - Page with the structured data.
 * @returns The nodes of all JSON-LD script elements, those of graphs one by one.
 * @throws If a script element holds no valid JSON.
 */
async function readStructuredData(page: Page): Promise<StructuredDataNode[]> {
  const scripts = await page.locator(STRUCTURED_DATA_SELECTOR).allTextContents()
  return scripts.flatMap((script) => {
    const data = JSON.parse(script) as StructuredDataNode & { '@graph'?: StructuredDataNode[] }
    return data['@graph'] ?? [data]
  })
}

/**
 * Finds the nodes of a type of schema.org in the structured data of the current page.
 *
 * @param page - Page with the structured data.
 * @param type - Type of schema.org, e.g. `NGO`.
 * @returns The nodes of the type, in the order of the page.
 */
async function findNodes<Node extends StructuredDataNode>(
  page: Page,
  type: string,
): Promise<Node[]> {
  return (await readStructuredData(page)).filter((node): node is Node => node['@type'] === type)
}

/**
 * Finds the one node that describes the association on the current page.
 *
 * @param page - Page with the structured data.
 * @returns The node of the association.
 * @throws If the page describes the association not exactly once.
 */
async function findOrganization(page: Page): Promise<Organization> {
  const organizations = await findNodes<Organization>(page, 'NGO')
  expect(organizations).toHaveLength(1)
  return organizations[0] as Organization
}

test.describe('/', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/')
  })

  test('describes the association under its name and address', async ({ page }) => {
    expect(await findOrganization(page)).toMatchObject({
      name: SITE_NAME,
      url: toCanonicalUrl('/'),
    })
  })

  test('gives the contact details of the provider identification in the footer', async ({
    page,
  }) => {
    const { email, telephone, address } = await findOrganization(page)
    const footer = page.getByRole('contentinfo')

    await expect(footer.locator(`a[href="mailto:${email}"]`)).toHaveCount(1)
    await expect(footer.locator(`a[href="tel:${telephone.replaceAll(' ', '')}"]`)).toHaveCount(1)
    await expect(footer.locator('address')).toContainText(`Postfach ${address.postOfficeBoxNumber}`)
    await expect(footer.locator('address')).toContainText(
      `${address.postalCode} ${address.addressLocality}`,
    )
  })

  test('gives the contact details and the register entry of the legal notice', async ({ page }) => {
    const { email, telephone, address, identifier } = await findOrganization(page)

    await page.goto('/legal-notice')
    const legalNotice = page.getByRole('main')

    await expect(legalNotice.locator(`a[href="mailto:${email}"]`)).toHaveCount(1)
    await expect(legalNotice.locator(`a[href="tel:${telephone.replaceAll(' ', '')}"]`)).toHaveCount(
      1,
    )
    await expect(legalNotice.locator('address')).toContainText(
      `Postfach ${address.postOfficeBoxNumber}`,
    )
    await expect(legalNotice.locator('address')).toContainText(
      `${address.postalCode} ${address.addressLocality}`,
    )
    await expect(legalNotice).toContainText(`${identifier.propertyID}, ${identifier.value}`)
  })

  test('links the association to the social media profiles that the footer links to', async ({
    page,
  }) => {
    const { sameAs } = await findOrganization(page)
    const profileLinks = page
      .getByRole('contentinfo')
      .locator('section')
      .filter({ has: page.getByRole('heading', { name: 'Social Media' }) })
      .getByRole('link')

    expect(sameAs).toEqual(
      await profileLinks.evaluateAll((links) => links.map((link) => link.getAttribute('href'))),
    )
  })

  test('names the logo of the association, which the website serves', async ({ page, request }) => {
    const { logo } = await findOrganization(page)

    expect(logo.startsWith(`${SITE_ORIGIN}/`)).toBe(true)
    const response = await request.get(new URL(logo).pathname)
    expect(response.ok()).toBe(true)
    expect(response.headers()['content-type']).toMatch(/^image\//)
  })

  test('names the website and the association as its publisher', async ({ page }) => {
    const organization = await findOrganization(page)

    expect(await findNodes(page, 'WebSite')).toEqual([
      expect.objectContaining({
        name: SITE_NAME,
        url: toCanonicalUrl('/'),
        publisher: { '@id': organization['@id'] },
      }),
    ])
  })

  test('needs no breadcrumb trail, because it is the top of the website', async ({ page }) => {
    expect(await findNodes(page, 'BreadcrumbList')).toEqual([])
  })
})

for (const path of TEST_URLS.filter((path) => path !== '/')) {
  test(`${path} describes the breadcrumb trail that it shows`, async ({ page }) => {
    await page.goto(path)
    const breadcrumbs = page.getByRole('navigation', { name: BREADCRUMB_NAVIGATION_NAME })
    const names = (await breadcrumbs.getByRole('listitem').allTextContents()).map((name) =>
      name.trim(),
    )
    const pathsAbove = await breadcrumbs
      .getByRole('link')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''))
    const paths = [...pathsAbove, path]

    expect(await findNodes(page, 'BreadcrumbList')).toEqual([
      {
        '@type': 'BreadcrumbList',
        itemListElement: names.map((name, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name,
          item: toCanonicalUrl(paths[index] ?? path),
        })),
      },
    ])
  })
}

for (const path of TEST_URLS) {
  test(`${path} states its structured data in JSON-LD only, without items of microdata`, async ({
    page,
  }) => {
    await page.goto(path)

    await expect(page.locator('[itemscope], [itemtype], [itemprop]')).toHaveCount(0)
  })
}

test.describe('with JavaScript', () => {
  test.use({ javaScriptEnabled: true })

  for (const path of TEST_URLS) {
    test(`${path} keeps the structured data of the prerendered page when its scripts run`, async ({
      page,
      request,
    }) => {
      const prerenderedStructuredData = await readPrerenderedElements(
        page,
        request,
        path,
        STRUCTURED_DATA_SELECTOR,
      )

      await page.goto(path, { waitUntil: 'networkidle' })

      expect(await readElements(page, STRUCTURED_DATA_SELECTOR)).toEqual(prerenderedStructuredData)
    })
  }

  test('following a link replaces the structured data with that of the page it leads to', async ({
    page,
    request,
  }) => {
    const structuredDataOfTarget = await readPrerenderedElements(
      page,
      request,
      '/kb',
      STRUCTURED_DATA_SELECTOR,
    )
    await page.goto('/', { waitUntil: 'networkidle' })

    await followLinkWithoutReload(
      page
        .getByRole('navigation', { name: PRIMARY_NAVIGATION_NAME })
        .getByRole('link', { name: 'Wissenswertes' }),
    )

    await expect
      .poll(() => readElements(page, STRUCTURED_DATA_SELECTOR))
      .toEqual(structuredDataOfTarget)
  })
})
