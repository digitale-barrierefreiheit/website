/**
 * Checks the page with the sitemap: a named navigation landmark that links to every page of the
 * website and another one for the portals of the association beside it. Both list the pages below a
 * page inside its list item, so that the hierarchy is clear without styles.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import { TEST_URLS } from '../../__tests__/routes'
import SitemapPage from '../sitemap.vue'
import { findSection, listLinkTargets, readText } from '../../__tests__/page-sections'

/**
 * Name of the section with the portals and of its navigation.
 */
const PORTALS_NAME = 'Interne Portale und Dokumente'

/**
 * Finds a navigation on the rendered page by its name.
 *
 * @param page - Root element of the rendered page.
 * @param name - Accessible name of the navigation.
 * @returns The navigation landmark.
 * @throws If the page has no navigation with this name.
 */
function findNavigation(page: Element, name: string): Element {
  const navigation = page.querySelector(`nav[aria-label="${name}"]`)
  if (!navigation) {
    throw new Error(`The page has no navigation named "${name}".`)
  }
  return navigation
}

/**
 * Finds the list item of a page or a chapter in a navigation by its name.
 *
 * @param navigation - The navigation landmark.
 * @param name - Text of the link of the page, or of the chapter.
 * @returns The list item.
 * @throws If the navigation has no such list item.
 */
function findEntry(navigation: Element, name: string): Element {
  const entry = [...navigation.querySelectorAll('li')].find(
    ({ firstElementChild }) => readText(firstElementChild) === name,
  )
  if (!entry) {
    throw new Error(`The navigation has no entry named "${name}".`)
  }
  return entry
}

describe('sitemap', () => {
  it('links to every page of the website', async () => {
    const page = await mountSuspended(SitemapPage)

    expect(readText(page.get('h1').element)).toBe('Seitenübersicht')
    expect(listLinkTargets(findNavigation(page.element, 'Seitenübersicht')).sort()).toEqual(
      [...TEST_URLS].sort(),
    )
  })

  it('lists the pages below a page inside its list item', async () => {
    const page = await mountSuspended(SitemapPage)
    const navigation = findNavigation(page.element, 'Seitenübersicht')
    const subpages = findEntry(navigation, 'Wissenswertes').querySelector('ul')

    expect(subpages && listLinkTargets(subpages)).toEqual([
      '/kb/accessibility',
      '/kb/accessibility-providers',
      '/kb/overlay-tools',
    ])
  })

  it('lists the portals of the association in a section of their own', async () => {
    const page = await mountSuspended(SitemapPage)
    const navigation = findNavigation(findSection(page.element, PORTALS_NAME), PORTALS_NAME)

    expect([...navigation.querySelectorAll(':scope > ul > li > a')].map(readText)).toEqual([
      'Design-System',
      'Informationssicherheits-Management-System (ISMS)',
      'Architekturdokumentation',
    ])
  })

  it('says who can open a portal', async () => {
    const page = await mountSuspended(SitemapPage)
    const navigation = findNavigation(page.element, PORTALS_NAME)
    const descriptions = [...navigation.querySelectorAll('p')].map(readText)

    expect(descriptions).toHaveLength(3)
    expect(descriptions[0]).toContain('Alle')
    expect(descriptions.slice(1).filter((text) => !text.includes('nur für Mitglieder'))).toEqual([])
  })

  it('names a chapter without a page of its own as text above its pages', async () => {
    const page = await mountSuspended(SitemapPage)
    const chapter = findEntry(findNavigation(page.element, PORTALS_NAME), 'Marke')

    expect(chapter.querySelector(':scope > a')).toBeNull()
    expect(listLinkTargets(chapter)[0]).toBe(
      'https://design.digitale-barrierefreiheit.org/marke/logo',
    )
  })

  it('marks English names, so that screen readers pronounce them right', async () => {
    const page = await mountSuspended(SitemapPage)
    const navigation = findNavigation(page.element, PORTALS_NAME)

    expect(findEntry(navigation, 'Error Summary').querySelector('a')?.lang).toBe('en')
    expect(findEntry(navigation, 'Typografie').querySelector('a')?.hasAttribute('lang')).toBe(false)
  })
})
