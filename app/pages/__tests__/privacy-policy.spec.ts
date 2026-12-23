/**
 * Checks the privacy policy: it gives only the information that Art. 13 GDPR requires, such as the
 * controller, the data protection officer, the processing when the website or the design manual is
 * visited, when people contact the association, become members, sign in to the member area or
 * donate, and the rights of the data subjects, presents the right to object separately, as
 * Art. 21 (4) GDPR requires, and states the date of its version, without a lead or an introduction.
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
  'Gestaltungshandbuch',
  'Kontaktaufnahme',
  'Mitgliedschaft',
  'Mitgliederbereich',
  'Spenden',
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

  it('names the host of the design manual and what it stores', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const manual = readText(findSection(page.element, 'Gestaltungshandbuch'))

    expect(manual).toContain('GitHub Pages, einem Dienst der GitHub, Inc. in den USA')
    expect(manual).toContain('speichert GitHub deine IP-Adresse aus Sicherheitsgründen')
  })

  it('names the legal basis for hosting the design manual in the USA', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const manual = findSection(page.element, 'Gestaltungshandbuch')

    expect(readText(manual)).toContain('(Artikel 6 Absatz 1 Buchstabe f DSGVO)')
    expect(readText(manual.querySelector('[lang="en"]'))).toBe('Data Privacy Framework')
    expect(readText(manual)).toContain('zertifiziert (Artikel 45 DSGVO)')
  })

  it('states that only the browser stores the color scheme of the design manual', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)

    expect(readText(findSection(page.element, 'Gestaltungshandbuch'))).toContain(
      'Ob du die helle oder die dunkle Darstellung wählst, speichert nur dein Browser.',
    )
  })

  it('names the processors that handle messages, calls and letters', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const contact = readText(findSection(page.element, 'Kontaktaufnahme'))

    expect(contact).toContain('Für E-Mail und Telefon nutzen wir Dienste von Microsoft.')
    expect(contact).toContain('letterei.de Postdienste GmbH (onlinebrief24.de)')
    expect(contact).toContain('in unserem Auftrag (Artikel 28 DSGVO)')
  })

  it('names the telephone provider as responsible for the connection data itself', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)

    expect(readText(findSection(page.element, 'Kontaktaufnahme'))).toContain(
      'Unser Telefonanbieter ist für die Verbindungsdaten selbst verantwortlich.',
    )
  })

  it('names the safeguards for contact data outside the European Union', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const contact = findSection(page.element, 'Kontaktaufnahme')

    expect(readText(contact.querySelector('[lang="en"]'))).toBe('Data Privacy Framework')
    expect(readText(contact)).toContain('Standardvertragsklauseln der Europäischen Kommission')
  })

  it('states how long the association keeps messages, call data and voice messages', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const contact = readText(findSection(page.element, 'Kontaktaufnahme'))

    expect(contact).toContain('Das prüfen wir spätestens nach drei Jahren.')
    expect(contact).toContain('in der Regel nach spätestens zwölf Monaten')
    expect(contact).toContain('Sprachnachrichten nach spätestens 90 Tagen')
  })

  it('names where the association stores the data of its members', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const membership = readText(findSection(page.element, 'Mitgliedschaft'))

    expect(membership).toContain('Microsoft Entra ID')
    expect(membership).toContain('in der Europäischen Union')
  })

  it('states when the association reviews the contact data of former members', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)

    expect(readText(findSection(page.element, 'Mitgliedschaft'))).toContain(
      'spätestens drei Jahre nach dem Ende des Jahres, in dem du austrittst',
    )
  })

  it('names the data of former members that the association keeps and the legal basis', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const membership = readText(findSection(page.element, 'Mitgliedschaft'))

    expect(membership).toContain('Dauerhaft behalten wir nur deinen Namen')
    expect(membership).toContain(
      'die Geschichte des Vereins zu dokumentieren (Artikel 6 Absatz 1 Buchstabe f DSGVO)',
    )
  })

  it('names every purpose of the health data', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)

    expect(readText(findSection(page.element, 'Mitgliedschaft'))).toContain(
      'um deine Interessen zu vertreten, barrierearm mit dir zu kommunizieren und dich zu unterstützen',
    )
  })

  it('states how the health data are stored and who has access', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const membership = readText(findSection(page.element, 'Mitgliedschaft'))

    expect(membership).toContain('Wir speichern sie getrennt von deinen übrigen Daten.')
    expect(membership).toContain('Zugriff hat nur, wer sie für diese Aufgaben braucht.')
  })

  it('deletes the health data after a withdrawal and at the end of the membership', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)

    expect(readText(findSection(page.element, 'Mitgliedschaft'))).toContain(
      'Dann löschen wir diese Angaben. Das tun wir auch, wenn deine Mitgliedschaft endet.',
    )
  })

  it('states that a withdrawal leaves the data for the membership untouched', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)

    expect(readText(findSection(page.element, 'Mitgliedschaft'))).toContain(
      'verarbeiten wir nach einem Widerruf weiter (Artikel 6 Absatz 1 Buchstabe b DSGVO)',
    )
  })

  it('processes health data only with consent, which can be withdrawn', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const membership = readText(findSection(page.element, 'Mitgliedschaft'))

    expect(membership).toContain('Artikel 9 Absatz 2 Buchstabe a DSGVO')
    expect(membership).toContain('mit Wirkung für die Zukunft widerrufen')
  })

  it('describes every page that members sign in to as one member area', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const memberArea = readText(findSection(page.element, 'Mitgliederbereich'))

    expect(memberArea).toContain(
      'alle unsere Seiten, auf denen du dich mit deinem Konto vom Verein anmeldest',
    )
    expect(memberArea).toContain('Microsoft 365 (SharePoint Online)')
    expect(memberArea).toContain('wie unsere Website bei Azure Static Web Apps')
  })

  it('names the cookies of the sign-in, their lifetime and why they need no consent', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const memberArea = readText(findSection(page.element, 'Mitgliederbereich'))

    expect(memberArea).toContain(
      'Dazu kommen nur Cookies für die Anmeldung. Sie gelten höchstens acht Stunden.',
    )
    expect(memberArea).toContain('(§ 25 Absatz 2 Nummer 2 TDDDG)')
  })

  it('names the data that protect the sign-in and the legal basis', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const memberArea = readText(findSection(page.element, 'Mitgliederbereich'))

    expect(memberArea).toContain('Für die Anmeldung in zwei Schritten speichern wir')
    expect(memberArea).toContain('mit Zeitpunkt, IP-Adresse und Gerät')
    expect(memberArea).toContain(
      'Das ist unser berechtigtes Interesse (Artikel 6 Absatz 1 Buchstabe f DSGVO).',
    )
  })

  it('states how long the association keeps sign-in logs and accounts', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const memberArea = readText(findSection(page.element, 'Mitgliederbereich'))

    expect(memberArea).toContain('Die Protokolle löschen wir nach höchstens zwölf Monaten')
    expect(memberArea).toContain('sperren wir dein Konto sofort')
    expect(memberArea).toContain('löschen es in der Regel nach spätestens zwölf Monaten')
  })

  it('names the data of donors', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const donations = readText(findSection(page.element, 'Spenden'))

    expect(donations).toContain(
      'deinen Namen, deine Bankverbindung, den Betrag, das Datum und den Verwendungszweck',
    )
    expect(donations).toContain('Für eine Zuwendungsbestätigung brauchen wir auch deine Anschrift.')
  })

  it('names the legal bases for processing donations', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const donations = readText(findSection(page.element, 'Spenden'))

    expect(donations).toContain('Abwicklung deiner Spende (Artikel 6 Absatz 1 Buchstabe b DSGVO)')
    expect(donations).toContain(
      '(Artikel 6 Absatz 1 Buchstabe c DSGVO, § 50 Einkommensteuer-Durchführungsverordnung, §§ 63 und 147 Abgabenordnung)',
    )
  })

  it('names the recipients of the data of donors', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const donations = readText(findSection(page.element, 'Spenden'))

    expect(donations).toContain('unsere Bank und, wenn es sie verlangt, das Finanzamt')
    expect(donations).toContain(
      'bei Microsoft, das sie in unserem Auftrag verarbeitet (Artikel 28 DSGVO)',
    )
  })

  it('states how long the association keeps the data of donors', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const donations = readText(findSection(page.element, 'Spenden'))

    expect(donations).toContain(
      'bewahren wir zehn Jahre auf, Belege acht Jahre, steuerlich wichtige Briefe und E-Mails sechs Jahre',
    )
    expect(donations).toContain(
      'drei Jahre nach dem Ende des Jahres, in dem du zuletzt gespendet oder uns geschrieben hast',
    )
  })

  it('names the providers that collect the data for the statistics of X and YouTube', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const networks = readText(findSection(page.element, 'Soziale Netzwerke und App-Stores'))

    expect(networks).toContain('Auch X und YouTube zeigen uns Statistiken zu unseren Profilen')
    expect(networks).toContain('die X Internet Unlimited Company und die Google Ireland Limited')
  })

  it('states what the association sees in the statistics of X and YouTube and why', async () => {
    const page = await mountSuspended(PrivacyPolicyPage)
    const networks = readText(findSection(page.element, 'Soziale Netzwerke und App-Stores'))

    expect(networks).toContain('Wir sehen darin nur zusammengefasste Zahlen.')
    expect(networks).toContain(
      'unsere Öffentlichkeitsarbeit zu verbessern (Artikel 6 Absatz 1 Buchstabe f DSGVO)',
    )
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
      '2026-12-24',
    )
  })
})
