/**
 * Checks that every PDF file of the website shares, as WCAG 2.2 and PDF/UA require of documents
 * that the association writes in Microsoft Word: a title that viewers show, the German language,
 * tags, text alternatives of all figures and embedded fonts, and the origin in Word and the
 * corporate typeface Facit. Each check is a test of Vitest in the suite that calls them.
 *
 * @module
 */
import { expect, it } from 'vitest'
import {
  findFontsOfPages,
  findPdfObjects,
  findPdfTrailerObject,
  isFontEmbedded,
  readFontName,
  readXmpTitle,
} from './pdf-documents'
import { type PdfFile, readPdfReference, readPdfString } from './pdf-objects'

/**
 * Defines the tests of the checks that every PDF file of the website shares.
 *
 * @param file - Objects, streams and trailer of the PDF file.
 * @param title - Title that the file states, which names the document and the association.
 */
export function checkAccessibleWordPdf(file: PdfFile, title: string): void {
  it('has a title that names the document and the association', () => {
    expect(readPdfString(findPdfTrailerObject(file, 'Info'), 'Title')).toBe(title)
  })

  it('states the same title in its XMP metadata', () => {
    expect(readXmpTitle(file)).toBe(title)
  })

  it('shows its title instead of its file name', () => {
    expect(findPdfTrailerObject(file, 'Root')).toMatch(/\/DisplayDocTitle\s+true\b/)
  })

  it('states that its language is German', () => {
    expect(readPdfString(findPdfTrailerObject(file, 'Root'), 'Lang')).toMatch(/^de(-DE)?$/i)
  })

  it('is tagged', () => {
    const catalog = findPdfTrailerObject(file, 'Root')

    expect(catalog).toMatch(/\/MarkInfo\s*<<\s*\/Marked\s+true\b/)
    expect(readPdfReference(catalog, 'StructTreeRoot')).toBeDefined()
  })

  it('describes every figure with a text alternative', () => {
    const figures = findPdfObjects(file, /\/S\s*\/Figure\b/)

    expect(figures.length).toBeGreaterThan(0)
    for (const [number, figure] of figures) {
      expect(readPdfString(figure, 'Alt')?.trim(), `figure ${number}`).toBeTruthy()
    }
  })

  it('embeds every font with which its pages set text', () => {
    const fonts = findFontsOfPages(file)

    expect(fonts.length).toBeGreaterThan(0)
    expect(fonts.filter((font) => !isFontEmbedded(file, font)).map(readFontName)).toEqual([])
  })

  it('was created in Microsoft Word', () => {
    expect(readPdfString(findPdfTrailerObject(file, 'Info'), 'Creator')).toMatch(/\bWord\b/)
  })

  it('is set in the corporate typeface Facit', () => {
    expect(
      findPdfObjects(file, /\/BaseFont\s*\/(?:[A-Z]{6}\+)?Facit-Regular\b/).length,
    ).toBeGreaterThan(0)
  })
}
