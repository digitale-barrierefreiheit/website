/**
 * Checks the breadcrumb trails that show visitors where a page lies in the structure of the
 * website.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import { findBreadcrumbTrail } from '../breadcrumbs'
import { TEST_URLS } from './routes'

describe('findBreadcrumbTrail', () => {
  it('leads from the home page through the knowledge base to an article', () => {
    expect(findBreadcrumbTrail('/kb/overlay-tools')).toEqual([
      { name: 'Startseite', path: '/' },
      { name: 'Wissenswertes', path: '/kb' },
      { name: 'Overlay-Tools', path: '/kb/overlay-tools' },
    ])
  })

  it('leads from the home page through the accessibility statement to a conformance report', () => {
    expect(findBreadcrumbTrail('/accessibility-statement/conformance-reports/website')).toEqual([
      { name: 'Startseite', path: '/' },
      { name: 'Erklärung zur Barrierefreiheit', path: '/accessibility-statement' },
      { name: 'Konformitätsberichte', path: '/accessibility-statement/conformance-reports' },
      {
        name: 'Konformitätsbericht der Website',
        path: '/accessibility-statement/conformance-reports/website',
      },
    ])
  })

  it('names every page of the website', () => {
    expect(TEST_URLS.map((path) => findBreadcrumbTrail(path).at(-1)?.path ?? 'missing')).toEqual([
      ...TEST_URLS,
    ])
  })

  it('leads from the home page to a page directly below it', () => {
    expect(findBreadcrumbTrail('/accessibility')).toEqual([
      { name: 'Startseite', path: '/' },
      { name: 'Barrierefreiheit', path: '/accessibility' },
    ])
  })

  it('consists of the home page alone on the home page', () => {
    expect(findBreadcrumbTrail('/')).toEqual([{ name: 'Startseite', path: '/' }])
  })

  it('ignores a slash at the end of the path', () => {
    expect(findBreadcrumbTrail('/kb/')).toEqual([
      { name: 'Startseite', path: '/' },
      { name: 'Wissenswertes', path: '/kb' },
    ])
  })

  it('throws for a page without a name, so that no trail misses a page', () => {
    expect(() => findBreadcrumbTrail('/kb/unknown')).toThrow('/kb/unknown')
  })
})
