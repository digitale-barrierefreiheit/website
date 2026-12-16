/**
 * Checks the legal notice ("Impressum"): it gives what § 5 DDG requires, that is the association as
 * the provider of the website with its postal address, which is its address in the register of
 * associations, the members of the board who represent it, two quick ways to contact it and its
 * entry in the register with its statutes, and who is responsible for the content under § 18 Abs. 2 MStV. Besides
 * that, it states only the charitable status of the association and the trademarks of the badges
 * of the app stores, whose guidelines require this notice, without a lead or an introduction.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import LegalNoticePage from '../legal-notice.vue'
import { findSection, listLinkTargets, readText } from '../../__tests__/page-sections'

/**
 * Headings of the sections of the legal notice, in their order.
 */
const SECTIONS = [
  'Anbieter',
  'Vertretung',
  'Kontakt',
  'Registereintrag',
  'Verantwortlich für den Inhalt',
  'Gemeinnützigkeit',
  'Marken',
] as const

/**
 * Members of the board, who represent the association under § 26 BGB.
 */
const BOARD_MEMBERS = ['Thomas Emanuell Josef Worm', 'Markus Wilfinger'] as const

describe('legal notice', () => {
  it('shows nothing but its title in its header', async () => {
    const page = await mountSuspended(LegalNoticePage)

    expect(readText(page.get('h1').element)).toBe('Impressum')
    expect(page.get('header').findAll('p')).toHaveLength(0)
  })

  it('consists only of the sections that the law and the association require', async () => {
    const page = await mountSuspended(LegalNoticePage)

    expect(page.findAll('h2').map((heading) => readText(heading.element))).toEqual(SECTIONS)
  })

  it('names the association as the provider of the website', async () => {
    const page = await mountSuspended(LegalNoticePage)

    expect(readText(findSection(page.element, 'Anbieter'))).toContain(
      'Digitale Barrierefreiheit e.V.',
    )
  })

  it('states the postal address of the association as its address', async () => {
    const page = await mountSuspended(LegalNoticePage)
    const address = findSection(page.element, 'Anbieter').querySelector('address')

    expect(readText(address)).toBe('Digitale Barrierefreiheit e.V. Postfach 4104 90021 Nürnberg')
  })

  it('applies to the profiles of the association in social networks', async () => {
    const page = await mountSuspended(LegalNoticePage)

    expect(readText(findSection(page.element, 'Anbieter'))).toContain(
      'Profile bei LinkedIn, X und YouTube',
    )
  })

  it('names the members of the board who represent the association', async () => {
    const page = await mountSuspended(LegalNoticePage)
    const representation = readText(findSection(page.element, 'Vertretung'))

    for (const member of BOARD_MEMBERS) {
      expect(representation).toContain(member)
    }
  })

  it('states that each member of the board represents the association alone', async () => {
    const page = await mountSuspended(LegalNoticePage)

    expect(readText(findSection(page.element, 'Vertretung'))).toContain(
      'vertritt den Verein allein',
    )
  })

  it('offers to contact the association by e-mail and by telephone', async () => {
    const page = await mountSuspended(LegalNoticePage)

    expect(listLinkTargets(findSection(page.element, 'Kontakt'))).toEqual([
      'mailto:verein@digitale-barrierefreiheit.org',
      'tel:+4991147794240',
    ])
  })

  it('states the entry of the association in the register of associations', async () => {
    const page = await mountSuspended(LegalNoticePage)
    const registration = readText(findSection(page.element, 'Registereintrag'))

    expect(registration).toContain('Vereinsregister des Amtsgerichts Nürnberg')
    expect(registration).toContain('VR 203143')
  })

  it('links to the statutes of the association with the entry in the register', async () => {
    const page = await mountSuspended(LegalNoticePage)
    const registration = findSection(page.element, 'Registereintrag')

    expect(listLinkTargets(registration)).toEqual(['/files/satzung.pdf'])
    expect(readText(registration.querySelector('a'))).toMatch(/^Satzung \(PDF, \d+ KB\)$/)
  })

  it('names who is responsible for the editorial content', async () => {
    const page = await mountSuspended(LegalNoticePage)
    const responsibility = readText(findSection(page.element, 'Verantwortlich für den Inhalt'))

    expect(responsibility).toContain('§ 18 Absatz 2 Medienstaatsvertrag')
    expect(responsibility).toContain('Thomas Emanuell Josef Worm')
  })

  it('states the charitable status of the association with its date and tax number', async () => {
    const page = await mountSuspended(LegalNoticePage)
    const charitableStatus = findSection(page.element, 'Gemeinnützigkeit')

    expect(readText(charitableStatus)).toContain('Zentralfinanzamt Nürnberg')
    expect(readText(charitableStatus)).toContain('241/107/70185 K13')
    expect(charitableStatus.querySelector('time')?.getAttribute('datetime')).toBe('2025-02-12')
  })
})
