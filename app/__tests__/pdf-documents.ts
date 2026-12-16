/**
 * Queries of the objects of a PDF file that the tests of the PDF files of the website share: the
 * objects whose source matches a pattern, the objects that the trailer refers to, the title in the
 * XMP metadata and the fonts of the pages.
 *
 * @module
 */
import { type PdfFile, readPdfReference } from './pdf-objects'

/**
 * Reference to another object in the source of an object, e.g. `12 0 R`.
 */
export const PDF_REFERENCE = /(\d+)\s+\d+\s+R\b/g

/**
 * Title in the XMP metadata of a document, which Adobe Acrobat shows.
 */
const XMP_TITLE = /<dc:title>\s*<rdf:Alt>\s*<rdf:li xml:lang="x-default">([^<]*)<\/rdf:li>/

/**
 * Font resources in a resource dictionary of a page, with the entries between the angle brackets,
 * e.g. `/Font <</T1_0 200 0 R /T1_1 202 0 R>>`.
 */
const FONT_RESOURCES = /\/Font\s*<<([^>]*)>>/

/**
 * Reference of a composite font to its descendant font, which describes its glyphs, e.g.
 * `/DescendantFonts [12 0 R]`.
 */
const DESCENDANT_FONT = /\/DescendantFonts\s*\[\s*(\d+)\s+\d+\s+R\b/

/**
 * Entry of a font descriptor that refers to the embedded program of the font, in any format.
 */
const FONT_FILE = /\/FontFile[23]?\s+\d+\s+\d+\s+R\b/

/**
 * Finds the objects of a PDF file whose source matches a pattern.
 *
 * @param file - Objects of the PDF file.
 * @param pattern - Pattern that the source of the objects matches.
 * @returns The number and the source of every matching object, in the order of their numbers.
 */
export function findPdfObjects(file: PdfFile, pattern: RegExp): [number, string][] {
  return [...file.objects].filter(([, source]) => pattern.test(source)).sort(([a], [b]) => a - b)
}

/**
 * Finds the object that an entry of the trailer of a PDF file refers to, e.g. the catalog `/Root`.
 *
 * @param file - Objects and trailer of the PDF file.
 * @param key - Key of the entry, without its slash.
 * @returns The source of the object, which is empty if there is none.
 */
export function findPdfTrailerObject(file: PdfFile, key: string): string {
  return file.objects.get(readPdfReference(file.trailer, key) ?? -1) ?? ''
}

/**
 * Reads the title in the XMP metadata of a PDF file.
 *
 * @param file - Objects, streams and trailer of the PDF file.
 * @returns The title, or nothing if the metadata states none.
 */
export function readXmpTitle(file: PdfFile): string | undefined {
  const metadata = file.streams.get(
    readPdfReference(findPdfTrailerObject(file, 'Root'), 'Metadata') ?? -1,
  )
  return XMP_TITLE.exec(Buffer.from(metadata ?? '', 'latin1').toString('utf8'))?.[1]
}

/**
 * Finds the fonts with which the pages of a PDF file set their text, through the font resources of
 * every page.
 *
 * @param file - Objects of the PDF file.
 * @returns The source of the dictionary of every font.
 */
export function findFontsOfPages(file: PdfFile): string[] {
  const numbers = new Set<number>()
  for (const [, page] of findPdfObjects(file, /\/Type\s*\/Page\b/)) {
    const resources = file.objects.get(readPdfReference(page, 'Resources') ?? -1) ?? page
    const fonts =
      file.objects.get(readPdfReference(resources, 'Font') ?? -1) ??
      FONT_RESOURCES.exec(resources)?.[1] ??
      ''
    for (const [, number] of fonts.matchAll(PDF_REFERENCE)) {
      numbers.add(Number(number))
    }
  }
  return [...numbers].map((number) => file.objects.get(number) ?? '')
}

/**
 * Checks whether the program of a font is embedded in a PDF file, so that every viewer shows its
 * text in the font in which the association set it.
 *
 * @param file - Objects of the PDF file.
 * @param font - Source of the dictionary of the font.
 * @returns Whether the font descriptor of the font, or of its descendant font if it is composite,
 *   refers to an embedded font program.
 */
export function isFontEmbedded(file: PdfFile, font: string): boolean {
  const descendant = DESCENDANT_FONT.exec(font)?.[1]
  const glyphs = descendant ? (file.objects.get(Number(descendant)) ?? '') : font
  return FONT_FILE.test(file.objects.get(readPdfReference(glyphs, 'FontDescriptor') ?? -1) ?? '')
}

/**
 * Reads the name of a font, e.g. `Times-Roman` or `EZBBKP+Facit-Regular`.
 *
 * @param font - Source of the dictionary of the font.
 * @returns The value of its entry `/BaseFont`, without the slash, or nothing if it has none.
 */
export function readFontName(font: string): string | undefined {
  return /\/BaseFont\s*\/([^\s/()<>[\]{}%]+)/.exec(font)?.[1]
}
