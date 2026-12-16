/**
 * Structured data in JSON-LD with the vocabulary of schema.org, from which search engines learn
 * who runs the website and where a page lies in it, so that they can show the name, logo and
 * contact details of the association and the breadcrumb trail of a page in their results.
 *
 * @module
 */
import type { Breadcrumb } from './breadcrumbs'
import { SITE_NAME, SITE_ORIGIN, toAbsoluteUrl, toCanonicalUrl } from './site'

/**
 * Node of structured data: a thing of a type of schema.org with its properties.
 */
export interface StructuredDataNode {
  /** Type of schema.org, e.g. `NGO` or `BreadcrumbList`. */
  '@type': string
  /** Properties of the thing by their names in schema.org. */
  [property: string]: unknown
}

/**
 * Identifier of the association in the structured data, by which other nodes refer to it.
 */
export const ORGANIZATION_ID = `${SITE_ORIGIN}/#organization`

/**
 * Identifier of the website in the structured data.
 */
const WEB_SITE_ID = `${SITE_ORIGIN}/#website`

/**
 * Profiles of the association on social media, the same that the footer links to.
 */
const SOCIAL_MEDIA_PROFILES = [
  'https://www.linkedin.com/company/106322536/',
  'https://x.com/dbf_ev',
  'https://www.youtube.com/@digitale-barrierefreiheit',
] as const

/**
 * Describes the association with the details of its provider identification in the footer, so
 * that search engines can show its name, logo and contact details.
 *
 * @param logoUrl - Path or URL of the logo of the association on the website, as importing the
 *   image gives it.
 * @returns Node of the type `NGO`.
 */
export function createOrganization(logoUrl: string): StructuredDataNode {
  return {
    '@type': 'NGO',
    '@id': ORGANIZATION_ID,
    name: SITE_NAME,
    legalName: SITE_NAME,
    url: toCanonicalUrl('/'),
    logo: toAbsoluteUrl(logoUrl),
    foundingDate: '2025-01',
    email: 'verein@digitale-barrierefreiheit.org',
    telephone: '+49 911 47794240',
    address: {
      '@type': 'PostalAddress',
      postOfficeBoxNumber: '4104',
      postalCode: '90021',
      addressLocality: 'Nürnberg',
      addressCountry: 'DE',
    },
    identifier: {
      '@type': 'PropertyValue',
      propertyID: 'Vereinsregister des Amtsgerichts Nürnberg',
      value: 'VR 203143',
    },
    sameAs: SOCIAL_MEDIA_PROFILES,
  }
}

/**
 * Describes the website, so that search engines show its name in their results.
 *
 * @returns Node of the type `WebSite`, published by the association.
 */
export function createWebSite(): StructuredDataNode {
  return {
    '@type': 'WebSite',
    '@id': WEB_SITE_ID,
    name: SITE_NAME,
    url: toCanonicalUrl('/'),
    inLanguage: 'de',
    publisher: { '@id': ORGANIZATION_ID },
  }
}

/**
 * Describes the breadcrumb trail of a page, so that search engines show where the page lies in the
 * website.
 *
 * @param trail - Pages from the home page to the page, in this order.
 * @returns Node of the type `BreadcrumbList` with the names and canonical addresses of the pages.
 */
export function createBreadcrumbList(trail: readonly Breadcrumb[]): StructuredDataNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: trail.map(({ name, path }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: toCanonicalUrl(path),
    })),
  }
}

/**
 * Serializes nodes of structured data as one graph in JSON-LD, for the content of a
 * `<script type="application/ld+json">` element.
 *
 * @param nodes - Nodes that describe the page.
 * @returns JSON of the graph, in which every `<` is escaped, so that no text in the data can end
 *   the script element.
 */
export function toJsonLd(nodes: readonly StructuredDataNode[]): string {
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes }).replaceAll(
    '<',
    '\\u003c',
  )
}
