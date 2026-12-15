/**
 * Checks the legal notice ("Impressum"): it names the association as the provider of the website,
 * the members of the board who represent it, its entry in the register of associations and two
 * quick ways to contact it, as § 5 DDG requires, and who is responsible for the content under § 18
 * Abs. 2 MStV. It also names the officers of the association.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import LegalNoticePage from '../legal-notice.vue'
import {
  findSection,
  listDefinitions,
  listLinkTargets,
  readText,
} from '../../__tests__/page-sections'

/**
 * Members of the board, who represent the association under § 26 BGB.
 */
const BOARD_MEMBERS = ['Thomas Emanuell Josef Worm', 'Markus Wilfinger'] as const

/**
 * Officers of the association with the persons who hold the offices.
 */
const OFFICERS = [
  ['Datenschutzbeauftragter', 'Thomas Emanuell Josef Worm'],
  ['Beauftragter für Informationssicherheit', 'Thomas Emanuell Josef Worm'],
  ['Gleichstellungsbeauftragter', 'Thomas Emanuell Josef Worm'],
  ['Kassenprüfer', 'Dietmar Schäffer'],
  ['Ersatz-Kassenprüfer', 'Sebastian Graeber'],
] as const

describe('legal notice', () => {
  it('names the association as the provider of the website', async () => {
    const page = await mountSuspended(LegalNoticePage)

    expect(readText(page.get('h1').element)).toBe('Impressum')
    expect(readText(findSection(page.element, 'Anbieter'))).toContain(
      'Digitale Barrierefreiheit e.V.',
    )
  })

  it('names the members of the board who represent the association', async () => {
    const page = await mountSuspended(LegalNoticePage)
    const representation = readText(findSection(page.element, 'Vertretung'))

    for (const member of BOARD_MEMBERS) {
      expect(representation).toContain(member)
    }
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

  it('names who is responsible for the editorial content', async () => {
    const page = await mountSuspended(LegalNoticePage)
    const responsibility = readText(findSection(page.element, 'Verantwortlich für den Inhalt'))

    expect(responsibility).toContain('§ 18 Absatz 2 Medienstaatsvertrag')
    expect(responsibility).toContain('Thomas Emanuell Josef Worm')
  })

  it('names the officers of the association', async () => {
    const page = await mountSuspended(LegalNoticePage)

    expect(listDefinitions(findSection(page.element, 'Ämter im Verein'))).toEqual(OFFICERS)
  })
})
