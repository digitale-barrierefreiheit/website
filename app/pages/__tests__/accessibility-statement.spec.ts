/**
 * Checks the accessibility statement, which follows the model of the EU Implementing Decision
 * 2018/1523 and § 7 BITV 2.0: it states how far the website conforms, which content is not yet
 * accessible and how the statement was made, and it offers a feedback mechanism and the way to the
 * conciliation body.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import AccessibilityStatementPage from '../accessibility-statement/index.vue'
import { findSection, listLinkTargets, readText } from '../../__tests__/page-sections'

/**
 * Website of the conciliation body under § 16 BGG.
 */
const CONCILIATION_BODY = 'https://www.schlichtungsstelle-bgg.de/'

describe('accessibility statement', () => {
  it('states how far the website conforms to the requirements', async () => {
    const page = await mountSuspended(AccessibilityStatementPage)

    expect(readText(page.get('h1').element)).toBe('Erklärung zur Barrierefreiheit')
    expect(readText(findSection(page.element, 'Wie barrierefrei unsere Website ist'))).toContain(
      'teilweise vereinbar',
    )
  })

  it('lists the content that is not yet accessible', async () => {
    const page = await mountSuspended(AccessibilityStatementPage)
    const barriers = findSection(page.element, 'Was noch nicht barrierefrei ist')

    expect(readText(barriers)).toContain('Mitgliedsantrag')
    expect(barriers.querySelectorAll('li').length).toBeGreaterThan(0)
  })

  it('states when and how the statement was made', async () => {
    const page = await mountSuspended(AccessibilityStatementPage)
    const evaluation = findSection(page.element, 'Wie wir die Barrierefreiheit prüfen')

    expect(evaluation.querySelector('time')?.getAttribute('datetime')).toBe('2026-12-15')
    expect(readText(evaluation)).toContain('Selbstbewertung')
  })

  it('offers ways to report barriers under the heading to which the footer leads', async () => {
    const page = await mountSuspended(AccessibilityStatementPage)
    const heading = page.get('#feedback')

    expect(heading.element.tagName).toBe('H2')
    expect(listLinkTargets(findSection(page.element, readText(heading.element)))).toEqual([
      'mailto:verein@digitale-barrierefreiheit.org',
      'tel:+4991147794240',
    ])
  })

  it('names the conciliation body and links to it', async () => {
    const page = await mountSuspended(AccessibilityStatementPage)

    expect(listLinkTargets(findSection(page.element, 'Schlichtungsverfahren'))).toContain(
      CONCILIATION_BODY,
    )
  })

  it('leads to the conformance reports', async () => {
    const page = await mountSuspended(AccessibilityStatementPage)

    expect(listLinkTargets(page.element)).toEqual(
      expect.arrayContaining([
        '/accessibility-statement/conformance-reports',
        '/accessibility-statement/conformance-reports/website',
      ]),
    )
  })
})
