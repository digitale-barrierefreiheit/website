/**
 * Checks that the membership application, the PDF form with which people apply to become members
 * of the association, is accessible as WCAG 2.2 and PDF/UA require: besides the checks of every
 * PDF file of the website in `accessible-pdf.ts`, it tags every form field and names it after its
 * visible label, marks the required fields, asks for place and date only once and lets the keyboard
 * follow its structure. Its size is checked through the links to it, e.g. in
 * `membership-banner.e2e.spec.ts`.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { checkAccessibleWordPdf } from './accessible-pdf'
import { findPdfObjects, PDF_REFERENCE } from './pdf-documents'
import { readPdfFile, readPdfReference, readPdfString } from './pdf-objects'

/**
 * Path of the membership application in the folder of static files.
 */
const MEMBERSHIP_APPLICATION_PATH = resolve(
  import.meta.dirname,
  '../../public/files/mitgliedsantrag.pdf',
)

/**
 * Objects, data of streams and trailer of the membership application.
 */
const MEMBERSHIP_APPLICATION = readPdfFile(readFileSync(MEMBERSHIP_APPLICATION_PATH))

/**
 * Title of the document, which viewers show instead of the file name.
 */
const TITLE = 'Mitgliedsantrag – Digitale Barrierefreiheit e.V.'

/**
 * Accessible name of every form field by the name of the field: the visible label of the field,
 * followed by an explanation where the label is an abbreviation or shared by several fields.
 */
const ACCESSIBLE_NAMES: Record<string, string> = {
  Vorname: 'Vorname',
  Nachname: 'Nachname',
  Strasse: 'Straße',
  Hausnummer: 'Hausnummer',
  Hausnummerzusatz: 'Zusatz zur Hausnummer',
  PLZ: 'PLZ (Postleitzahl)',
  Wohnort: 'Wohnort',
  Land: 'Land',
  Geburtstag: 'Geburtsdatum: Tag',
  Geburtsmonat: 'Geburtsdatum: Monat',
  Geburtsjahr: 'Geburtsdatum: Jahr',
  Telefon: 'Telefonnummer',
  EMail: 'E-Mail-Adresse',
  IchHabeEineSchwerbehinderung: 'Ich habe eine Schwerbehinderung',
  GdB: 'GdB (Grad der Behinderung)',
  Krankheit: 'Ich leide unter folgender Erkrankung, die die Nutzung digitaler Dienste erschwert',
  Schwierigkeiten: 'Bei der Nutzung digitaler Dienste stoße ich regelmäßig auf folgende Probleme',
  OrtDatum: 'Ort, Datum',
  UnterschriftAntrag: 'Unterschrift der antragstellenden Person',
  IchWilligeInDieDatenverarbeitungEin:
    'Ich willige ein, dass der Verein Digitale Barrierefreiheit e.V. die von mir übermittelten Daten zu den genannten Zwecken elektronisch speichern und verarbeiten darf',
  UnterschriftDatenschutzeinwilligung:
    'Unterschrift zur Einwilligung in die Datenspeicherung und -verarbeitung',
  Kontoinhaber: 'Kontoinhaber',
  IBAN: 'IBAN',
  Kreditinstitut: 'Kreditinstitut',
  BIC: 'BIC',
  UnterschriftKontoinhaber: 'Unterschrift des Kontoinhabers',
}

/**
 * Visible label of the place and date of the three declarations that the form asks to sign: the
 * application, the consent to the processing of the data and the SEPA direct debit mandate.
 */
const PLACE_AND_DATE_LABEL = 'Ort, Datum'

/**
 * Accessible names of the fields of the personal details, which the form asks for as
 * "Pflichtangaben" and MUST therefore mark as required.
 */
const REQUIRED_FIELDS = [
  'Vorname',
  'Nachname',
  'Straße',
  'Hausnummer',
  'PLZ (Postleitzahl)',
  'Wohnort',
  'Land',
  'Geburtsdatum: Tag',
  'Geburtsdatum: Monat',
  'Geburtsdatum: Jahr',
  'Telefonnummer',
  'E-Mail-Adresse',
]

/**
 * Flag of a form field that marks it as required, in the field flags `/Ff`.
 */
const REQUIRED_FLAG = 2

/**
 * Finds the form field of a widget annotation: the widget itself if it is merged with its field,
 * or else its parent.
 *
 * @param widget - Source of the widget annotation.
 * @returns The source of the dictionary of the field.
 */
function findField(widget: string): string {
  if (readPdfString(widget, 'T') !== undefined) {
    return widget
  }
  return MEMBERSHIP_APPLICATION.objects.get(readPdfReference(widget, 'Parent') ?? -1) ?? ''
}

/**
 * Finds the objects that form elements of the structure tree contain, directly or through an object
 * reference.
 *
 * @returns The numbers of the objects.
 */
function findContentOfFormElements(): Set<number> {
  const content = new Set<number>()
  for (const [, element] of findPdfObjects(MEMBERSHIP_APPLICATION, /\/S\s*\/Form\b/)) {
    for (const [, number] of element.matchAll(PDF_REFERENCE)) {
      const object = MEMBERSHIP_APPLICATION.objects.get(Number(number)) ?? ''
      content.add(readPdfReference(object, 'Obj') ?? Number(number))
    }
  }
  return content
}

/**
 * Reads the field flags of a form field.
 *
 * @param field - Source of the dictionary of the field.
 * @returns The value of its entry `/Ff`, or 0 if it has none.
 */
function readFieldFlags(field: string): number {
  return Number(/\/Ff\s+(\d+)/.exec(field)?.[1] ?? 0)
}

/**
 * Widget annotations of the membership application, with which its form fields appear on its
 * pages: one for each field, except for the field of place and date, which appears at every
 * signature.
 */
const WIDGETS = findPdfObjects(MEMBERSHIP_APPLICATION, /\/Subtype\s*\/Widget\b/)

/**
 * Form fields of the widget annotations, in the order of the widgets.
 */
const FIELDS = WIDGETS.map(([, widget]) => findField(widget))

describe('membership application', () => {
  checkAccessibleWordPdf(MEMBERSHIP_APPLICATION, TITLE)

  it('lets the keyboard follow the order of its structure', () => {
    const pages = findPdfObjects(MEMBERSHIP_APPLICATION, /\/Type\s*\/Page\b/)

    expect(pages.length).toBeGreaterThan(0)
    for (const [number, page] of pages) {
      expect(page, `page ${number}`).toMatch(/\/Tabs\s*\/S\b/)
    }
  })

  it('tags every form field as a form element of its structure', () => {
    const contentOfFormElements = findContentOfFormElements()

    WIDGETS.forEach(([number, widget], index) => {
      const name = readPdfString(FIELDS[index] ?? '', 'T')

      expect(widget, name).toMatch(/\/StructParent\s+\d+/)
      expect(contentOfFormElements.has(number), name).toBe(true)
    })
  })

  it('names every form field after its visible label', () => {
    expect(
      Object.fromEntries(
        FIELDS.map((field) => [readPdfString(field, 'T'), readPdfString(field, 'TU')]),
      ),
    ).toEqual(ACCESSIBLE_NAMES)
  })

  it('marks the fields of the personal details as required', () => {
    expect(
      new Set(
        FIELDS.filter((field) => readFieldFlags(field) & REQUIRED_FLAG).map((field) =>
          readPdfString(field, 'TU'),
        ),
      ),
    ).toEqual(new Set(REQUIRED_FIELDS))
  })

  it('asks for place and date once for all three signatures', () => {
    const fieldsOfPlaceAndDate = FIELDS.filter((field) =>
      readPdfString(field, 'TU')?.startsWith(PLACE_AND_DATE_LABEL),
    )
    const namesOfPlaceAndDate = new Set(
      fieldsOfPlaceAndDate.map((field) => readPdfString(field, 'T')),
    )

    expect(fieldsOfPlaceAndDate).toHaveLength(3)
    expect(namesOfPlaceAndDate.size).toBe(1)
  })
})
