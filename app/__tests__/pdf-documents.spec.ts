/**
 * Checks the queries of the objects of PDF files that the tests of the PDF files of the website
 * share.
 *
 * @module
 */
import { describe, expect, it } from 'vitest'
import {
  findFontsOfPages,
  findPdfObjects,
  findPdfTrailerObject,
  isFontEmbedded,
  readFontName,
  readXmpTitle,
} from './pdf-documents'
import { type PdfFile, readPdfFile } from './pdf-objects'

/**
 * Builds a PDF file from the sources of its numbered objects and its trailer, as far as the
 * queries need it.
 *
 * @param numberedObjects - Number and body of every object.
 * @param trailer - Source of the trailer dictionary.
 * @returns Objects, streams and trailer of the file.
 */
function buildPdfFile(numberedObjects: [number, string][], trailer = '<<>>'): PdfFile {
  const lines = numberedObjects.map(([number, body]) => `${number} 0 obj\n${body}\nendobj`)
  return readPdfFile(Buffer.from([...lines, `trailer\n${trailer}\nstartxref`].join('\n'), 'utf8'))
}

describe('findPdfObjects', () => {
  it('finds the objects whose source matches, in the order of their numbers', () => {
    const file = buildPdfFile([
      [3, '<</S/Figure>>'],
      [1, '<</S/Figure/Alt(Logo)>>'],
      [2, '<</S/P>>'],
    ])

    expect(findPdfObjects(file, /\/S\s*\/Figure\b/).map(([number]) => number)).toEqual([1, 3])
  })
})

describe('findPdfTrailerObject', () => {
  it('finds the object that an entry of the trailer refers to', () => {
    const file = buildPdfFile([[1, '<</Type/Catalog>>']], '<</Root 1 0 R>>')

    expect(findPdfTrailerObject(file, 'Root')).toBe('<</Type/Catalog>>')
  })

  it('returns an empty source if the trailer has no such entry', () => {
    expect(findPdfTrailerObject(buildPdfFile([]), 'Info')).toBe('')
  })
})

describe('readXmpTitle', () => {
  it('reads the title of the XMP metadata to which the catalog refers', () => {
    const xmp =
      '<dc:title><rdf:Alt><rdf:li xml:lang="x-default">Satzung – Verein</rdf:li></rdf:Alt>'
    const file = buildPdfFile(
      [
        [1, '<</Type/Catalog/Metadata 2 0 R>>'],
        [2, `<</Type/Metadata>>stream\n${xmp}\nendstream`],
      ],
      '<</Root 1 0 R>>',
    )

    expect(readXmpTitle(file)).toBe('Satzung – Verein')
  })

  it('returns nothing if the metadata states no title', () => {
    expect(
      readXmpTitle(buildPdfFile([[1, '<</Type/Catalog>>']], '<</Root 1 0 R>>')),
    ).toBeUndefined()
  })
})

describe('findFontsOfPages', () => {
  it('finds the fonts of direct and referenced resources of every page once', () => {
    const file = buildPdfFile([
      [1, '<</Type/Page/Resources<</Font<</F1 5 0 R/F2 6 0 R>>>>>>'],
      [2, '<</Type/Page/Resources 3 0 R>>'],
      [3, '<</Font 4 0 R>>'],
      [4, '<</F1 5 0 R/F3 7 0 R>>'],
      [5, '<</BaseFont/A>>'],
      [6, '<</BaseFont/B>>'],
      [7, '<</BaseFont/C>>'],
    ])

    expect(findFontsOfPages(file).map(readFontName)).toEqual(['A', 'B', 'C'])
  })
})

describe('isFontEmbedded', () => {
  it('finds the embedded program of a simple font', () => {
    const file = buildPdfFile([[2, '<</FontFile3 3 0 R>>']])

    expect(isFontEmbedded(file, '<</Subtype/Type1/FontDescriptor 2 0 R>>')).toBe(true)
  })

  it('finds the embedded program of the descendant font of a composite font', () => {
    const file = buildPdfFile([
      [2, '<</Subtype/CIDFontType2/FontDescriptor 3 0 R>>'],
      [3, '<</FontFile2 4 0 R>>'],
    ])

    expect(isFontEmbedded(file, '<</Subtype/Type0/DescendantFonts[2 0 R]>>')).toBe(true)
  })

  it('rejects a font without an embedded program', () => {
    const file = buildPdfFile([[2, '<</FontName/Arial>>']])

    expect(isFontEmbedded(file, '<</BaseFont/Times-Roman>>')).toBe(false)
    expect(isFontEmbedded(file, '<</BaseFont/Arial/FontDescriptor 2 0 R>>')).toBe(false)
  })
})

describe('readFontName', () => {
  it('reads the name of a font without its slash', () => {
    expect(readFontName('<</BaseFont/EZBBKP+Facit-Regular/Subtype/Type1>>')).toBe(
      'EZBBKP+Facit-Regular',
    )
  })

  it('returns nothing if the font has no name', () => {
    expect(readFontName('<</Subtype/Type3>>')).toBeUndefined()
  })
})
