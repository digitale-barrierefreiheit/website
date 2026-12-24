/**
 * Checks the portals of the association that the sitemap for visitors lists below the pages of the
 * website: the manual of the design system with all its pages, the information security management
 * system with its registers and the architecture documentation.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { PORTALS } from '../portals'
import type { SitemapPage } from '../sitemap'
import { MANUAL_URL, readAddresses } from './sitemap-xml'

/**
 * Lists the addresses of a page and of all pages below it, depth first. Chapters without a page of
 * their own have none.
 *
 * @param page - Page of a portal.
 * @returns The addresses in the order of the sitemap.
 */
function listAddresses({ path, subpages }: SitemapPage): string[] {
  return [...(path ? [path] : []), ...(subpages ?? []).flatMap(listAddresses)]
}

describe('PORTALS', () => {
  it('starts with the design system, followed by the portals for members', () => {
    expect(PORTALS.map(({ name }) => name)).toEqual([
      'Design-System',
      'Informationssicherheits-Management-System (ISMS)',
      'Architekturdokumentation',
    ])
  })

  it('says of every portal what it is about', () => {
    expect(PORTALS.filter(({ description }) => !description)).toEqual([])
  })

  it('lists every page of the manual that the sitemap for search engines lists', () => {
    const published = readAddresses().filter((address) => address.startsWith(MANUAL_URL))
    const listed = PORTALS.flatMap(listAddresses).filter((address) =>
      address.startsWith(MANUAL_URL),
    )

    expect(listed.sort()).toEqual(published)
  })

  it('starts every portal with a page that the sitemap for search engines lists', () => {
    const addresses = readAddresses()

    expect(PORTALS.filter(({ path }) => !path || !addresses.includes(path))).toEqual([])
  })

  it('lists the registers of the information security management system', () => {
    const [, isms] = PORTALS

    expect(isms?.subpages?.map(({ name }) => name)).toEqual([
      'Verzeichnis der Verarbeitungstätigkeiten',
      'Aufbewahrungs- und Löschregeln',
      'Interessenabwägungen',
    ])
  })

  it('lists no page twice', () => {
    const addresses = PORTALS.flatMap(listAddresses)

    expect(addresses).toEqual([...new Set(addresses)])
  })
})
