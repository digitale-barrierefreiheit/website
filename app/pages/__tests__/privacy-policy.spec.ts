/**
 * Checks the privacy policy: it gives the information that Art. 13 GDPR requires, such as the
 * controller, the data protection officer, the processing when the website is visited and the
 * rights of the data subjects, presents the right to object separately, as Art. 21 (4) GDPR
 * requires, and holds the section on reporting vulnerabilities to which the `security.txt` leads.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import PrivacyPolicyPage from '../privacy-policy.vue'
import { findSection, listLinkTargets, readText } from '../../__tests__/page-sections'

/**
 * Address of the online form of the supervisory authority for complaints.
 */
const COMPLAINT_FORM = 'https://www.lda.bayern.de/de/beschwerde.html'

describe('privacy policy', () => {
  it('names the association as the controller and leads to its legal notice', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const controller = findSection(page.element, 'Verantwortlicher')

    expect(readText(page.get('h1').element)).toBe('Datenschutzerklärung')
    expect(readText(controller)).toContain('Digitale Barrierefreiheit e.V.')
    expect(listLinkTargets(controller)).toContain('/legal-notice')
  })

  it('names the data protection officer and how to reach him', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const officer = findSection(page.element, 'Datenschutzbeauftragter')

    expect(readText(officer)).toContain('Thomas Emanuell Josef Worm')
    expect(listLinkTargets(officer)).toContain('mailto:verein@digitale-barrierefreiheit.org')
  })

  it('names the host, who processes data on behalf of the association', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const visit = readText(findSection(page.element, 'Wenn du unsere Website besuchst'))

    expect(visit).toContain('Microsoft Ireland Operations Limited')
    expect(visit).toContain('Artikel 28 DSGVO')
    expect(visit).toContain('setzt keine Cookies')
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

  it('explains how to report a vulnerability under the heading that the security.txt names', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const heading = page.get('#security-vulnerabilities')

    expect(heading.element.tagName).toBe('H3')
    expect(readText(heading.element)).toBe('Sicherheitslücke melden')
  })

  it('states the date of its version', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)

    expect(page.find('time[datetime="2026-12-15"]').exists()).toBe(true)
  })
})
