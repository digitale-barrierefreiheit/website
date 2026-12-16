/**
 * Checks the reader of the objects of PDF files, with which tests check the accessibility of the
 * PDF files of the website.
 *
 * @module
 */
import { deflateSync } from 'node:zlib'
import { describe, expect, it } from 'vitest'
import { readPdfFile, readPdfReference, readPdfString, unescapePdfString } from './pdf-objects'

/**
 * Builds a PDF file from its lines, as far as the reader needs it, without a cross-reference
 * table.
 *
 * @param lines - Lines of the file.
 * @returns Bytes of the file.
 */
function buildPdf(lines: string[]): Buffer {
  return Buffer.from(lines.join('\n'), 'latin1')
}

/**
 * Builds an object stream that holds objects in compressed form, as PDF 1.5 allows.
 *
 * @param numberedObjects - Number and source of every object that the stream holds.
 * @returns Source of the indirect object of the stream, with its compressed data.
 */
function buildObjectStream(numberedObjects: [number, string][]): string {
  let body = ''
  const numbersAndOffsets: number[] = []
  for (const [number, source] of numberedObjects) {
    numbersAndOffsets.push(number, body.length)
    body += `${source}\n`
  }
  const header = `${numbersAndOffsets.join(' ')}\n`
  const data = deflateSync(Buffer.from(header + body, 'latin1')).toString('latin1')
  const dictionary = `<</Type/ObjStm/N ${numberedObjects.length}/First ${header.length}/Filter/FlateDecode/Length ${data.length}>>`
  return `9 0 obj\n${dictionary}\nstream\n${data}\nendstream\nendobj`
}

describe('readPdfFile', () => {
  it('reads every object by its number', () => {
    const { objects } = readPdfFile(
      buildPdf([
        '%PDF-1.7',
        '1 0 obj',
        '<</Type/Catalog/Pages 2 0 R>>',
        'endobj',
        '2 0 obj <</Type/Pages/Kids[]/Count 0>> endobj',
      ]),
    )

    expect(objects.get(1)).toBe('<</Type/Catalog/Pages 2 0 R>>')
    expect(objects.get(2)).toBe('<</Type/Pages/Kids[]/Count 0>>')
  })

  it('leaves out the data of streams', () => {
    const { objects } = readPdfFile(
      buildPdf(['3 0 obj', '<</Length 13>>', 'stream', 'BT (Hallo) ET', 'endstream', 'endobj']),
    )

    expect(objects.get(3)).toBe('<</Length 13>>')
  })

  it('reads the data of every stream by the number of its object', () => {
    const { streams } = readPdfFile(
      buildPdf(['3 0 obj', '<</Length 13>>', 'stream', 'BT (Hallo) ET', 'endstream', 'endobj']),
    )

    expect(streams.get(3)).toBe('BT (Hallo) ET')
  })

  it('reads the objects that compressed object streams hold', () => {
    const { objects } = readPdfFile(
      buildPdf([
        buildObjectStream([
          [4, '<</Type/Annot/Subtype/Widget/T(Vorname)>>'],
          [5, '<</Type/Annot/Subtype/Widget/T(Nachname)>>'],
        ]),
      ]),
    )

    expect(objects.get(4)).toBe('<</Type/Annot/Subtype/Widget/T(Vorname)>>')
    expect(objects.get(5)).toBe('<</Type/Annot/Subtype/Widget/T(Nachname)>>')
  })

  it('reads the trailer that follows a cross-reference table', () => {
    const { trailer } = readPdfFile(
      buildPdf([
        '1 0 obj <</Type/Catalog>> endobj',
        'trailer',
        '<</Size 2/Root 1 0 R/Info 2 0 R>>',
        'startxref',
        '0',
        '%%EOF',
      ]),
    )

    expect(trailer).toBe('<</Size 2/Root 1 0 R/Info 2 0 R>>')
  })

  it('reads the trailer that a cross-reference stream holds', () => {
    const { trailer } = readPdfFile(
      buildPdf([
        '1 0 obj <</Type/Catalog>> endobj',
        '8 0 obj',
        '<</Type/XRef/Size 9/Root 1 0 R/Info 2 0 R/W[1 2 1]/Length 0>>',
        'stream',
        '',
        'endstream',
        'endobj',
      ]),
    )

    expect(trailer).toBe('<</Type/XRef/Size 9/Root 1 0 R/Info 2 0 R/W[1 2 1]/Length 0>>')
  })
})

describe('readPdfString', () => {
  it('reads a literal string', () => {
    expect(readPdfString('<</Lang(de-DE)>>', 'Lang')).toBe('de-DE')
  })

  it('reads balanced parentheses and escaped characters of a literal string', () => {
    expect(readPdfString('<</T(a(b)\\)\\\\\\101\\n)>>', 'T')).toBe('a(b))\\A\n')
  })

  it('ignores an escaped line break, which continues a literal string on the next line', () => {
    expect(readPdfString('<</T(Mitglieds\\\nantrag)>>', 'T')).toBe('Mitgliedsantrag')
  })

  it('reads a hexadecimal string', () => {
    expect(readPdfString('<</T<48 61 6C 6C 6F>>>', 'T')).toBe('Hallo')
  })

  it('reads a string in UTF-16, which starts with a byte order mark', () => {
    expect(readPdfString('<</T<FEFF00C400DF20AC>>>', 'T')).toBe('Äß€')
    expect(readPdfString('<</T(\xFE\xFF\x00\xC4)>>', 'T')).toBe('Ä')
  })

  it('reads the characters in which PDFDocEncoding differs from Latin-1', () => {
    expect(readPdfString('<</Title(A \\205 B \\214Zitat\\215 \\240 \\326l)>>', 'Title')).toBe(
      'A – B „Zitat“ € Öl',
    )
  })

  it('does not mistake a longer key for the key', () => {
    expect(readPdfString('<</TU(Vorname \\(Pflichtfeld\\))/T(Vorname)>>', 'T')).toBe('Vorname')
  })

  it('returns nothing if the entry is missing or is no string', () => {
    expect(readPdfString('<</T(Vorname)>>', 'TU')).toBeUndefined()
    expect(readPdfString('<</MK<</CA(4)>>>>', 'MK')).toBeUndefined()
  })
})

describe('readPdfReference', () => {
  it('reads the number of the object that an entry refers to', () => {
    expect(readPdfReference('<</Size 12/Root 10 0 R/Info 11 0 R>>', 'Info')).toBe(11)
  })

  it('returns nothing if the entry is missing or is no reference', () => {
    expect(readPdfReference('<</Root 10 0 R>>', 'Info')).toBeUndefined()
    expect(readPdfReference('<</Size 12>>', 'Size')).toBeUndefined()
  })
})

describe('unescapePdfString', () => {
  it('replaces escaped characters, octal codes and line continuations with their bytes', () => {
    expect(
      unescapePdfString(String.raw`\(\247 1\)\tA\\B\
C`),
    ).toBe('(§ 1)\tA\\BC')
  })
})
