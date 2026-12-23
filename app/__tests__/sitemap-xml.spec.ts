/**
 * Checks the XML sitemap `public/sitemap.xml`, which tells search engines the canonical address of
 * every page of the website and of the manual of the association's design system, following the
 * sitemap protocol (https://www.sitemaps.org/protocol.html). The sitemap for visitors, the page
 * `/sitemap`, is checked in `sitemap.spec.ts`.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { JSDOM } from 'jsdom'
import { describe, expect, it } from 'vitest'
import { toCanonicalUrl } from '../site'
import { TEST_URLS } from './routes'

/**
 * Sitemap of the website, which the website serves as it is.
 */
const SITEMAP_FILE = resolve(import.meta.dirname, '../../public/sitemap.xml')

/**
 * Namespace of the elements of the sitemap protocol.
 */
const SITEMAP_NAMESPACE = 'http://www.sitemaps.org/schemas/sitemap/0.9'

/**
 * Address of the start page of the design system's manual, with which the addresses of all its
 * pages begin. Search engines accept them in the sitemap of the website, because the `robots.txt`
 * of the manual names it (https://www.sitemaps.org/protocol.html#sitemaps_cross_submits).
 */
const MANUAL_URL = 'https://design.digitale-barrierefreiheit.org/'

/**
 * Reads the sitemap as an XML document.
 *
 * @returns The parsed sitemap.
 * @throws If the file cannot be read or is not well-formed XML.
 */
function readSitemap(): Document {
  return new JSDOM(readFileSync(SITEMAP_FILE, 'utf8'), { contentType: 'application/xml' }).window
    .document
}

/**
 * Reads the addresses of the sitemap.
 *
 * @returns All addresses in the order in which the sitemap lists them.
 * @throws If the file cannot be read or is not well-formed XML.
 */
function readAddresses(): string[] {
  return [...readSitemap().getElementsByTagNameNS(SITEMAP_NAMESPACE, 'loc')].map((location) =>
    (location.textContent ?? '').trim(),
  )
}

describe('sitemap.xml', () => {
  it('is a set of URLs of the sitemap protocol', () => {
    const { localName, namespaceURI } = readSitemap().documentElement

    expect({ localName, namespaceURI }).toEqual({
      localName: 'urlset',
      namespaceURI: SITEMAP_NAMESPACE,
    })
  })

  it('lists the canonical address of every page of the website and nothing else of it', () => {
    const addresses = readAddresses().filter((address) => !address.startsWith(MANUAL_URL))

    expect(addresses).toEqual(TEST_URLS.map((path) => toCanonicalUrl(path)))
  })

  it('lists the pages of the manual after those of the website, each once and sorted', () => {
    const addresses = readAddresses().slice(TEST_URLS.length)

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
