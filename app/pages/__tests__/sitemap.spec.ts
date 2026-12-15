/**
 * Checks the page with the sitemap: a named navigation landmark that links to every page of the
 * website and lists the pages below a page inside its list item, so that the hierarchy of the
 * website is clear without styles.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import { TEST_URLS } from '../../__tests__/routes'
import SitemapPage from '../sitemap.vue'
import { listLinkTargets, readText } from '../../__tests__/page-sections'

/**
 * Finds the navigation with the sitemap on the rendered page.
 *
 * @param page - Root element of the rendered page.
 * @returns The navigation landmark of the sitemap.
 * @throws If the page has no navigation named after the sitemap.
 */
function findSitemapNavigation(page: Element): Element {
  const navigation = page.querySelector('nav[aria-label="Seitenübersicht"]')
  if (!navigation) {
    throw new Error('The page has no navigation named "Seitenübersicht".')
  }
  return navigation
}

describe('sitemap', () => {
  it('links to every page of the website', async () => {
    const page = await mountSuspended(SitemapPage)

    expect(readText(page.get('h1').element)).toBe('Seitenübersicht')
    expect(listLinkTargets(findSitemapNavigation(page.element)).sort()).toEqual(
      [...TEST_URLS].sort(),
    )
  })

  it('lists the pages below a page inside its list item', async () => {
    const page = await mountSuspended(SitemapPage)
    const knowledgeBase = findSitemapNavigation(page.element).querySelector('a[href="/kb"]')
    const subpages = [...(knowledgeBase?.parentElement?.children ?? [])].find(
      (child) => child.tagName === 'UL',
    )

    expect(subpages && listLinkTargets(subpages)).toEqual([
      '/kb/accessibility',
      '/kb/accessibility-providers',
      '/kb/overlay-tools',
    ])
  })
})
