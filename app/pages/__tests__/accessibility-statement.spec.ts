/**
 * Checks the accessibility statement, which follows the model of the EU Implementing Decision
 * 2018/1523 and § 7 BITV 2.0 and consists only of its sections, without a lead or an introduction:
 * it states how far the website conforms, points out the handwritten signatures and how the
 * statement was made, and it offers a feedback mechanism and the way to the conciliation body.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import { REPORT_DATE } from '~/conformance-report'
import AccessibilityStatementPage from '../accessibility-statement/index.vue'
import { findSection, listLinkTargets, readText } from '../../__tests__/page-sections'

/**
 * Headings of the sections of the accessibility statement, in their order.
 */
const SECTIONS = [
  'Geltungsbereich',
  'Stand der Vereinbarkeit',
  'Erstellung dieser Erklärung',
  'Barriere melden',
  'Schlichtungsverfahren',
] as const

/**
 * Website of the conciliation body under § 16 BGG.
 */
const CONCILIATION_BODY = 'https://www.schlichtungsstelle-bgg.de/'

/**
 * Notice on the handwritten signatures that the membership application asks for, which the
 * association keeps for legal certainty and names for transparency.
 */
const SIGNATURE_NOTICE =
  'Unser Mitgliedsantrag als PDF verlangt aus Gründen der Rechtssicherheit noch Unterschriften von Hand.'

describe('accessibility statement', () => {
  it('shows nothing but its title in its header', async () => {
    const page = await mountSuspended(AccessibilityStatementPage)

    expect(readText(page.get('h1').element)).toBe('Erklärung zur Barrierefreiheit')
    expect(page.get('header').findAll('p')).toHaveLength(0)
  })

  it('consists only of the sections of the model statement', async () => {
    const page = await mountSuspended(AccessibilityStatementPage)

    expect(page.findAll('h2').map((heading) => readText(heading.element))).toEqual(SECTIONS)
  })

  it('states how far the website conforms to the requirements', async () => {
    const page = await mountSuspended(AccessibilityStatementPage)

    expect(readText(findSection(page.element, 'Stand der Vereinbarkeit'))).toContain(
      'vollständig vereinbar',
    )
  })

  it('points out the handwritten signatures of the membership application', async () => {
    const page = await mountSuspended(AccessibilityStatementPage)
    const status = findSection(page.element, 'Stand der Vereinbarkeit')

    expect([...status.querySelectorAll('p')].map(readText)).toContain(SIGNATURE_NOTICE)
  })

  it('states when and how the statement was made', async () => {
    const page = await mountSuspended(AccessibilityStatementPage)
    const evaluation = findSection(page.element, 'Erstellung dieser Erklärung')

    expect(evaluation.querySelector('time')?.getAttribute('datetime')).toBe(REPORT_DATE)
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
