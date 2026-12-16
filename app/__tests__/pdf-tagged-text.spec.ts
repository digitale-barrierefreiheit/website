/**
 * Checks the reader of the text that the structure elements of tagged PDF files contain.
 *
 * @module
 */
import { deflateSync } from 'node:zlib'
import { describe, expect, it } from 'vitest'
import { type PdfFile, readPdfFile } from './pdf-objects'
import { readMarkedContent, readTaggedText } from './pdf-tagged-text'

/**
 * Builds a PDF file from the bodies of its numbered objects, as far as the reader needs it.
 *
 * @param numberedObjects - Number and body of every object.
 * @returns Objects and streams of the file.
 */
function buildPdfFile(numberedObjects: [number, string][]): PdfFile {
  const lines = numberedObjects.map(([number, body]) => `${number} 0 obj\n${body}\nendobj`)
  return readPdfFile(Buffer.from(lines.join('\n'), 'latin1'))
}

/**
 * Builds the body of a content stream compressed with the Flate method, as Word exports it.
 *
 * @param content - Operators of the content stream.
 * @returns Body of the stream object, with its dictionary and its compressed data.
 */
function buildContentStream(content: string): string {
  const data = deflateSync(Buffer.from(content, 'latin1')).toString('latin1')
  return `<</Filter/FlateDecode/Length ${data.length}>>stream\n${data}\nendstream`
}

describe('readMarkedContent', () => {
  it('reads the text of every marked-content sequence by its identifier, without artifacts', () => {
    const content = [
      '/H1 <</MCID 0 >>BDC BT [(\\247)-3 (1 Name)]TJ ET EMC',
      '/P <</MCID 1/Lang (de-DE)>> BDC BT (Der )Tj /Span <</ActualText <FEFF0078>>> BDC (Verein)Tj EMC',
      '/Artifact BMC (Kopfzeile)Tj EMC ( hei\\337t)Tj <466F> Tj ET EMC',
      '/Artifact <</Type/Pagination>> BDC (1)Tj EMC',
    ].join('\n')

    expect(readMarkedContent(content)).toEqual(
      new Map([
        [0, '§1 Name'],
        [1, 'Der Verein heißtFo'],
      ]),
    )
  })
})

describe('readTaggedText', () => {
  it('reads the text of an element and its children through all kinds of marked content', () => {
    const file = buildPdfFile([
      [1, '<</Type/Page/Contents [2 0 R 3 0 R]>>'],
      [2, buildContentStream('/P <</MCID 0>> BDC (1. Erster)Tj EMC')],
      [3, buildContentStream('/P <</MCID 1>> BDC ( Teil)Tj EMC /P <</MCID 2>> BDC (!)Tj EMC')],
      [4, '<</Type/Page/Contents 5 0 R>>'],
      [
        5,
        '<<>>stream\n/P <</MCID 0>> BDC (, Zweiter)Tj EMC /Span <</MCID 1>> BDC ( Ende)Tj EMC\nendstream',
      ],
      [6, '<</MCID 0/Pg 4 0 R/Type/MCR>>'],
      [7, '<</S/LBody/K [0 <</MCID 1/Pg 1 0 R/Type/MCR>> 6 0 R 8 0 R]/Pg 1 0 R>>'],
      [8, '<</S/P/K [9 0 R <</MCID 2/Pg 1 0 R>>]/Pg 4 0 R>>'],
      [9, '<</S/Span/K [<</Obj 1 0 R/Type/OBJR>> 1]/Pg 4 0 R>>'],
    ])

    expect(readTaggedText(file)(7)).toBe('1. Erster Teil, Zweiter Ende!')
  })

  it('reads nothing of an element without content', () => {
    expect(readTaggedText(buildPdfFile([[1, '<</S/P>>']]))(1)).toBe('')
  })
})
