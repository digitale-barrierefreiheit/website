/**
 * Checks that the membership application, the PDF form with which people apply to become members
 * of the association, is accessible as WCAG 2.2 and PDF/UA require: it states its title and
 * language, is tagged, describes its logo, tags every form field and names it after its visible
 * label, marks the required fields and lets the keyboard follow its structure. It also checks that
 * the form keeps its origin in Microsoft Word and the corporate typeface Facit of the association.
 * Its size is checked through the links to it, e.g. in `membership-banner.e2e.spec.ts`.
 *
 * @module
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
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
const { objects, streams, trailer } = readPdfFile(readFileSync(MEMBERSHIP_APPLICATION_PATH))

/**
 * Reference to another object in the source of an object, e.g. `12 0 R`.
 */
const REFERENCE = /(\d+)\s+\d+\s+R\b/g

/**
 * Title of the document, which viewers show instead of the file name.
 */
const TITLE = 'Mitgliedsantrag – Digitale Barrierefreiheit e.V.'

/**
 * Title in the XMP metadata of the document, which Adobe Acrobat shows.
 */
const XMP_TITLE = /<dc:title>\s*<rdf:Alt>\s*<rdf:li xml:lang="x-default">([^<]*)<\/rdf:li>/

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
  OrtDatumAntrag: 'Ort, Datum der Antragstellung',
  UnterschriftAntrag: 'Unterschrift der antragstellenden Person',
  IchWilligeInDieDatenverarbeitungEin:
    'Ich willige ein, dass der Verein Digitale Barrierefreiheit e.V. die von mir übermittelten Daten zu den genannten Zwecken elektronisch speichern und verarbeiten darf',
  OrtDatumDatenschutzeinwilligung: 'Ort, Datum der Datenschutzeinwilligung',
  UnterschriftDatenschutzeinwilligung:
    'Unterschrift zur Einwilligung in die Datenspeicherung und -verarbeitung',
  Kontoinhaber: 'Kontoinhaber',
  IBAN: 'IBAN',
  Kreditinstitut: 'Kreditinstitut',
  BIC: 'BIC',
  OrtDatumSEPAMandat: 'Ort, Datum des SEPA-Lastschriftmandats',
  UnterschriftKontoinhaber: 'Unterschrift des Kontoinhabers',
}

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
 * Finds the objects of the membership application whose source matches a pattern.
 *
 * @param pattern - Pattern that the source of the objects matches.
 * @returns The number and the source of every matching object, in the order of their numbers.
 */
function findObjects(pattern: RegExp): [number, string][] {
  return [...objects].filter(([, source]) => pattern.test(source)).sort(([a], [b]) => a - b)
}

/**
 * Finds the object that an entry of the trailer refers to, e.g. the catalog `/Root`.
 *
 * @param key - Key of the entry, without its slash.
 * @returns The source of the object, which is empty if there is none.
 */
function findTrailerObject(key: string): string {
  return objects.get(readPdfReference(trailer, key) ?? -1) ?? ''
}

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
  return objects.get(readPdfReference(widget, 'Parent') ?? -1) ?? ''
}

/**
 * Finds the objects that form elements of the structure tree contain, directly or through an object
 * reference.
 *
 * @returns The numbers of the objects.
 */
function findContentOfFormElements(): Set<number> {
  const content = new Set<number>()
  for (const [, element] of findObjects(/\/S\s*\/Form\b/)) {
    for (const [, number] of element.matchAll(REFERENCE)) {
      content.add(readPdfReference(objects.get(Number(number)) ?? '', 'Obj') ?? Number(number))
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
 * Widget annotations of the membership application, one for each form field.
 */
const WIDGETS = findObjects(/\/Subtype\s*\/Widget\b/)

/**
 * Form fields of the widget annotations, in the order of the widgets.
 */
const FIELDS = WIDGETS.map(([, widget]) => findField(widget))

describe('membership application', () => {
  it('has a title that names the form and the association', () => {
    expect(readPdfString(findTrailerObject('Info'), 'Title')).toBe(TITLE)
  })

  it('states the same title in its XMP metadata', () => {
    const metadata = streams.get(readPdfReference(findTrailerObject('Root'), 'Metadata') ?? -1)
    const xmp = Buffer.from(metadata ?? '', 'latin1').toString('utf8')

    expect(XMP_TITLE.exec(xmp)?.[1]).toBe(TITLE)
  })

  it('shows its title instead of its file name', () => {
    expect(findTrailerObject('Root')).toMatch(/\/DisplayDocTitle\s+true\b/)
  })

  it('states that its language is German', () => {
    expect(readPdfString(findTrailerObject('Root'), 'Lang')).toMatch(/^de(-DE)?$/i)
  })

  it('is tagged', () => {
    const catalog = findTrailerObject('Root')

    expect(catalog).toMatch(/\/MarkInfo\s*<<\s*\/Marked\s+true\b/)
    expect(readPdfReference(catalog, 'StructTreeRoot')).toBeDefined()
  })

  it('describes every figure with a text alternative', () => {
    const figures = findObjects(/\/S\s*\/Figure\b/)

    expect(figures.length).toBeGreaterThan(0)
    for (const [number, figure] of figures) {
      expect(readPdfString(figure, 'Alt')?.trim(), `figure ${number}`).toBeTruthy()
    }
  })

  it('lets the keyboard follow the order of its structure', () => {
    const pages = findObjects(/\/Type\s*\/Page\b/)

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

  it('was created in Microsoft Word', () => {
    expect(readPdfString(findTrailerObject('Info'), 'Creator')).toMatch(/\bWord\b/)
  })

  it('is set in the corporate typeface Facit', () => {
    expect(findObjects(/\/BaseFont\s*\/(?:[A-Z]{6}\+)?Facit-Regular\b/).length).toBeGreaterThan(0)
  })
})
