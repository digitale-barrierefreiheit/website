/**
 * Checks the sitemap, which lists all pages of the website in their hierarchy, so that visitors can
 * find every page in more than one way, as WCAG success criterion 2.4.5 Multiple Ways requires.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { buildSitemap, type SitemapPage } from '../sitemap'
import { TEST_URLS } from './routes'

/**
 * Lists the paths of a page of the sitemap and of all pages below it, depth first.
 *
 * @param page - Page of the sitemap.
 * @returns The path of the page, followed by the paths of the pages below it.
 */
function listPaths({ path, subpages }: SitemapPage): (string | undefined)[] {
  return [path, ...(subpages ?? []).flatMap(listPaths)]
}

/**
 * Finds a page in the sitemap by its path.
 *
 * @param page - Page of the sitemap at which the search starts.
 * @param path - Path of the page to find.
 * @returns The page, or `undefined` if neither the page nor a page below it has the path.
 */
function findPage(page: SitemapPage, path: string): SitemapPage | undefined {
  if (page.path === path) {
    return page
  }
  return page.subpages?.map((subpage) => findPage(subpage, path)).find(Boolean)
}

/**
 * Names the pages directly below a page of the sitemap.
 *
 * @param path - Path of the page.
 * @returns Short names of the pages directly below the page, in the order of the sitemap.
 */
function nameSubpages(path: string): string[] {
  return findPage(buildSitemap(), path)?.subpages?.map(({ name }) => name) ?? []
}

describe('buildSitemap', () => {
  it('starts with the home page', () => {
    expect(buildSitemap()).toMatchObject({ name: 'Startseite', path: '/' })
  })

  it('lists every page of the website exactly once', () => {
    expect(listPaths(buildSitemap()).sort()).toEqual([...TEST_URLS].sort())
  })

  it('lists the articles of the knowledge base below its overview', () => {
    expect(nameSubpages('/kb')).toEqual(['Barrierefreiheit', 'Anbietervergleich', 'Overlay-Tools'])
  })

  it('lists the conformance report of the website below the overview of the reports', () => {
    expect(nameSubpages('/accessibility-statement')).toEqual(['Konformitätsberichte'])
    expect(nameSubpages('/accessibility-statement/conformance-reports')).toEqual([
      'Konformitätsbericht der Website',
    ])
  })

  it('lists no pages below a page without subpages', () => {
    expect(nameSubpages('/legal-notice')).toEqual([])
  })
})
