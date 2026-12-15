/**
 * Checks the privacy policy: it gives only the information that Art. 13 GDPR requires, such as the
 * controller, the data protection officer, the processing when the website is visited, when people
 * contact the association or become members, and the rights of the data subjects, presents the
 * right to object separately, as Art. 21 (4) GDPR requires, and states the date of its version,
 * without a lead or an introduction.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import PrivacyPolicyPage from '../privacy-policy.vue'
import { findSection, listLinkTargets, readText } from '../../__tests__/page-sections'

/**
 * Headings of the sections of the privacy policy, in their order.
 */
const SECTIONS = [
  'Verantwortlicher',
  'Datenschutzbeauftragter',
  'Besuch der Website',
  'Kontaktaufnahme',
  'Mitgliedschaft',
  'Mitgliederbereich',
  'Soziale Netzwerke und App-Stores',
  'Deine Rechte',
  'Stand',
] as const

/**
 * Address of the online form of the supervisory authority for complaints.
 */
const COMPLAINT_FORM = 'https://www.lda.bayern.de/de/beschwerde.html'

describe('privacy policy', () => {
  it('shows nothing but its title in its header', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)

    expect(readText(page.get('h1').element)).toBe('Datenschutzerklärung')
    expect(page.get('header').findAll('p')).toHaveLength(0)
  })

  it('consists only of the sections that Art. 13 GDPR requires and its date', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)

    expect(page.findAll('h2').map((heading) => readText(heading.element))).toEqual(SECTIONS)
  })

  it('names the association as the controller and leads to its legal notice', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const controller = findSection(page.element, 'Verantwortlicher')

    expect(readText(controller)).toContain('Digitale Barrierefreiheit e.V.')
    expect(listLinkTargets(controller)).toContain('/legal-notice')
  })

  it('states the postal address of the controller', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)

    expect(readText(findSection(page.element, 'Verantwortlicher'))).toContain(
      'Postfach 4104, 90021 Nürnberg',
    )
  })

  it('names the data protection officer and how to reach him', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const officer = findSection(page.element, 'Datenschutzbeauftragter')

    expect(readText(officer)).toContain('Thomas Emanuell Josef Worm')
    expect(listLinkTargets(officer)).toContain('mailto:verein@digitale-barrierefreiheit.org')
  })

  it('names the host, who processes data on behalf of the association', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const visit = readText(findSection(page.element, 'Besuch der Website'))

    expect(visit).toContain('Microsoft Ireland Operations Limited')
    expect(visit).toContain('Artikel 28 DSGVO')
    expect(visit).toContain('setzt keine Cookies')
  })

  it('names where the association stores the data of its members', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const membership = readText(findSection(page.element, 'Mitgliedschaft'))

    expect(membership).toContain('Microsoft Entra ID')
    expect(membership).toContain('in der Europäischen Union')
  })

  it('processes health data only with consent, which can be withdrawn', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const membership = readText(findSection(page.element, 'Mitgliedschaft'))

    expect(membership).toContain('Artikel 9 Absatz 2 Buchstabe a DSGVO')
    expect(membership).toContain('mit Wirkung für die Zukunft widerrufen')
  })

  it('explains the right to object under a heading of its own', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const rights = findSection(page.element, 'Deine Rechte')

    expect([...rights.querySelectorAll('h3')].map(readText)).toContain('Widerspruchsrecht')
  })

  it('names the supervisory authority and links to its form for complaints', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const rights = findSection(page.element, 'Deine Rechte')

    expect(readText(rights)).toContain('Bayerische Landesamt für Datenschutzaufsicht')
    expect(listLinkTargets(rights)).toContain(COMPLAINT_FORM)
  })

  it('states the date of its version', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)

    expect(findSection(page.element, 'Stand').querySelector('time')?.getAttribute('datetime')).toBe(
      '2026-12-15',
    )
  })
})
