/**
 * Checks the XML sitemap `public/sitemap.xml`, which tells search engines the canonical address of
 * every page of the website, the sign-in pages of the portals for members and the pages of the
 * manual of the association's design system, following the sitemap protocol
 * (https://www.sitemaps.org/protocol.html). Search engines accept addresses on other domains only if
 * the `robots.txt` there names this sitemap
 * (https://www.sitemaps.org/protocol.html#sitemaps_cross_submits). The sitemap for visitors, the
 * page `/sitemap`, is checked in `sitemap.spec.ts` and `portals.spec.ts`.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { toCanonicalUrl } from '../site'
import { TEST_URLS } from './routes'
import { MANUAL_URL, readAddresses, readSitemap, SITEMAP_NAMESPACE } from './sitemap-xml'

/**
 * Sign-in pages of the portals for members, the only pages there that everybody can open.
 */
const SIGN_IN_PAGES = [
  'https://architecture.digitale-barrierefreiheit.org/',
  'https://security.digitale-barrierefreiheit.org/anmeldung',
]

describe('sitemap.xml', () => {
  it('is a set of URLs of the sitemap protocol', () => {
    const { localName, namespaceURI } = readSitemap().documentElement

    expect({ localName, namespaceURI }).toEqual({
      localName: 'urlset',
      namespaceURI: SITEMAP_NAMESPACE,
    })
  })

  it('lists the canonical address of every page of the website, then the sign-in pages', () => {
    const addresses = readAddresses().filter((address) => !address.startsWith(MANUAL_URL))

    expect(addresses).toEqual([...TEST_URLS.map((path) => toCanonicalUrl(path)), ...SIGN_IN_PAGES])
  })

  it('lists the pages of the manual at the end, each once and sorted', () => {
    const addresses = readAddresses().slice(TEST_URLS.length + SIGN_IN_PAGES.length)

    expect(addresses[0]).toBe(MANUAL_URL)
    expect(addresses).toEqual([...new Set(addresses)].sort())
  })

  it('lists the pages of the manual without file extensions, queries and fragments', () => {
    const paths = readAddresses()
      .filter((address) => address.startsWith(MANUAL_URL))
      .map((address) => address.slice(MANUAL_URL.length))

    expect(paths.filter((path) => !/^([a-z0-9-]+\/)*[a-z0-9-]*$/.test(path))).toEqual([])
  })
})
