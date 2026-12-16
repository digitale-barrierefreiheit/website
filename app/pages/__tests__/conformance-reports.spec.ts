/**
 * Checks the register of conformance reports, which consists only of its sections, without a lead
 * or an introduction: it leads to the report on the website itself and says for every service of
 * another provider that visitors use through the website whether a report exists, with links in
 * English marked as such.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import ConformanceReportsPage from '../accessibility-statement/conformance-reports/index.vue'
import { findSection, listLinkTargets, readText } from '../../__tests__/page-sections'

/**
 * Services of other providers that the register covers, in its order.
 */
const THIRD_PARTY_SERVICES = [
  'Mitgliederbereich: SharePoint Online',
  'Anmeldung: Microsoft Authenticator',
  'Soziale Netzwerke: LinkedIn, X und YouTube',
] as const

describe('register of conformance reports', () => {
  it('shows nothing but its title in its header', async () => {
    const page = await mountSuspended(ConformanceReportsPage)

    expect(readText(page.get('h1').element)).toBe('Konformitätsberichte')
    expect(page.get('header').findAll('p')).toHaveLength(0)
  })

  it('leads to the conformance report of the website', async () => {
    const page = await mountSuspended(ConformanceReportsPage)

    expect(listLinkTargets(findSection(page.element, 'Unsere Website'))).toContain(
      '/accessibility-statement/conformance-reports/website',
    )
  })

  it('covers every service of another provider that visitors use', async () => {
    const page = await mountSuspended(ConformanceReportsPage)
    const services = findSection(page.element, 'Dienste anderer Anbieter')

    expect([...services.querySelectorAll('h3')].map(readText)).toEqual(THIRD_PARTY_SERVICES)
  })

  it('marks every link to a page in English', async () => {
    const page = await mountSuspended(ConformanceReportsPage)
    const linksInEnglish = page.findAll('a').filter((link) => link.text().endsWith('(englisch)'))

    expect(linksInEnglish.length).toBeGreaterThan(0)
    for (const link of linksInEnglish) {
      expect(link.attributes('hreflang')).toBe('en')
    }
  })
})
