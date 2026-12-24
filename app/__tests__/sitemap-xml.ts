/**
 * Reader of the sitemap for search engines, `public/sitemap.xml`, for all tests that compare it with
 * other lists of pages.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { JSDOM } from 'jsdom'

/**
 * Sitemap of the website, which the website serves as it is.
 */
const SITEMAP_FILE = resolve(import.meta.dirname, '../../public/sitemap.xml')

/**
 * Namespace of the elements of the sitemap protocol.
 */
export const SITEMAP_NAMESPACE = 'http://www.sitemaps.org/schemas/sitemap/0.9'

/**
 * Address of the start page of the design system's manual, with which the addresses of all its
 * pages begin.
 */
export const MANUAL_URL = 'https://design.digitale-barrierefreiheit.org/'

/**
 * Reads the sitemap as an XML document.
 *
 * @returns The parsed sitemap.
 * @throws If the file cannot be read or is not well-formed XML.
 */
export function readSitemap(): Document {
  return new JSDOM(readFileSync(SITEMAP_FILE, 'utf8'), { contentType: 'application/xml' }).window
    .document
}

/**
 * Reads the addresses of the sitemap.
 *
 * @returns All addresses in the order in which the sitemap lists them.
 * @throws If the file cannot be read or is not well-formed XML.
 */
export function readAddresses(): string[] {
  return [...readSitemap().getElementsByTagNameNS(SITEMAP_NAMESPACE, 'loc')].map((location) =>
    (location.textContent ?? '').trim(),
  )
}
