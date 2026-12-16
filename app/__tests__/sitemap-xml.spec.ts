/**
 * Checks the XML sitemap `public/sitemap.xml`, which tells search engines the canonical address of
 * every page of the website, following the sitemap protocol
 * (https://www.sitemaps.org/protocol.html). The sitemap for visitors, the page `/sitemap`, is
 * checked in `sitemap.spec.ts`.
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
 * Reads the sitemap as an XML document.
 *
 * @returns The parsed sitemap.
 * @throws If the file cannot be read or is not well-formed XML.
 */
function readSitemap(): Document {
  return new JSDOM(readFileSync(SITEMAP_FILE, 'utf8'), { contentType: 'application/xml' }).window
    .document
}

describe('sitemap.xml', () => {
  it('is a set of URLs of the sitemap protocol', () => {
    const { localName, namespaceURI } = readSitemap().documentElement

    expect({ localName, namespaceURI }).toEqual({
      localName: 'urlset',
      namespaceURI: SITEMAP_NAMESPACE,
    })
  })

  it('lists the canonical address of every page and nothing else', () => {
    const addresses = [...readSitemap().getElementsByTagNameNS(SITEMAP_NAMESPACE, 'loc')].map(
      (location) => location.textContent?.trim(),
    )

    expect(addresses).toEqual(TEST_URLS.map((path) => toCanonicalUrl(path)))
  })
})
