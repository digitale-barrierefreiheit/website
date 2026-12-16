/**
 * Reader of the objects of PDF files, with which tests check the accessibility of the PDF files of
 * the website, e.g. their title, language, tags and form fields, without a PDF library. It reads
 * the dictionaries of all objects, also of those that compressed object streams hold, and the data
 * of their streams as they are stored, e.g. the uncompressed XMP metadata.
 *
 * @module
 */
import { inflateSync } from 'node:zlib'

/**
 * Objects of a PDF file and its trailer, as the reader returns them.
 */
export interface PdfFile {
  /** Source of every object by its number, without the data of its stream. */
  objects: Map<number, string>
  /** Data of the stream of every stream object by its number, as Latin-1 characters. */
  streams: Map<number, string>
  /** Source of the trailer dictionary, which refers to the catalog and the document information. */
  trailer: string
}

/**
 * Indirect object of a PDF file, with its number and its body up to the keyword `endobj`.
 */
const INDIRECT_OBJECT = /(\d+)\s+\d+\s+obj\b([\s\S]*?)\bendobj\b/g

/**
 * Stream in the body of an indirect object, with its data between the keywords `stream` and
 * `endstream`.
 */
const STREAM = /\bstream(?:\r\n|\r|\n)([\s\S]*)\bendstream\b/

/**
 * Line break at the end of the data of a stream, which separates it from the keyword `endstream`
 * and is not part of the data.
 */
const END_OF_LINE_BEFORE_ENDSTREAM = /(?:\r\n|\r|\n)$/

/**
 * Trailer dictionary that follows a cross-reference table, before the keyword `startxref`.
 */
const TRAILER = /\btrailer\s*(<<[\s\S]*?>>)\s*startxref\b/g

/**
 * Characters that end the name of a key: white space and the delimiters of PDF.
 */
const KEY_END = String.raw`(?=[\s()<>[\]{}/%])`

/**
 * Characters that a backslash escapes in a literal string, by the letter that follows it.
 */
const ESCAPED_CHARACTERS: Record<string, string> = {
  n: '\n',
  r: '\r',
  t: '\t',
  b: '\b',
  f: '\f',
}

/**
 * Escape sequence of a literal string: a backslash with an octal code of up to three digits, a
 * line break or another character.
 */
const ESCAPE_SEQUENCE = /\\(?:([0-7]{1,3})|(\r\n|\r|\n)|([\s\S]))/g

/**
 * Characters in which PDFDocEncoding differs from Latin-1, by their byte, e.g. the dash `0x85`, the
 * German quotation marks `0x8c` and `0x8d` and the euro sign `0xa0`, as ISO 32000-1 lists them.
 */
const PDF_DOC_ENCODING_DIFFERENCES: Record<number, string> = {
  0x18: '˘',
  0x19: 'ˇ',
  0x1a: 'ˆ',
  0x1b: '˙',
  0x1c: '˝',
  0x1d: '˛',
  0x1e: '˚',
  0x1f: '˜',
  0x80: '•',
  0x81: '†',
  0x82: '‡',
  0x83: '…',
  0x84: '—',
  0x85: '–',
  0x86: 'ƒ',
  0x87: '⁄',
  0x88: '‹',
  0x89: '›',
  0x8a: '−',
  0x8b: '‰',
  0x8c: '„',
  0x8d: '“',
  0x8e: '”',
  0x8f: '‘',
  0x90: '’',
  0x91: '‚',
  0x92: '™',
  0x93: 'ﬁ',
  0x94: 'ﬂ',
  0x95: 'Ł',
  0x96: 'Œ',
  0x97: 'Š',
  0x98: 'Ÿ',
  0x99: 'Ž',
  0x9a: 'ı',
  0x9b: 'ł',
  0x9c: 'œ',
  0x9d: 'š',
  0x9e: 'ž',
  0xa0: '€',
}

/**
 * Byte order mark with which a text string in UTF-16 starts, as Latin-1 characters.
 */
const UTF_16_BYTE_ORDER_MARK = '\xFE\xFF'

/**
 * Reads the objects and the trailer of a PDF file.
 *
 * @param pdf - Bytes of the PDF file.
 * @returns The objects of the file and the data of their streams by their numbers and its last
 *   trailer, which is empty if the file has none.
 * @throws If an object stream is not compressed with the Flate method.
 */
export function readPdfFile(pdf: Buffer): PdfFile {
  const source = pdf.toString('latin1')
  const objects = new Map<number, string>()
  const streams = new Map<number, string>()
  for (const [, number, body = ''] of source.matchAll(INDIRECT_OBJECT)) {
    const stream = STREAM.exec(body)
    const dictionary = (stream ? body.slice(0, stream.index) : body).trim()
    objects.set(Number(number), dictionary)
    if (stream) {
      streams.set(Number(number), (stream[1] ?? '').replace(END_OF_LINE_BEFORE_ENDSTREAM, ''))
    }
    if (stream && /\/Type\s*\/ObjStm\b/.test(dictionary)) {
      readObjectStream(dictionary, stream[1] ?? '').forEach((object, key) =>
        objects.set(key, object),
      )
    }
  }
  const trailer =
    [...source.matchAll(TRAILER)].at(-1)?.[1] ??
    [...objects.values()].findLast((object) => /\/Type\s*\/XRef\b/.test(object)) ??
    ''
  return { objects, streams, trailer }
}

/**
 * Reads the objects that a compressed object stream holds.
 *
 * @param dictionary - Source of the dictionary of the object stream.
 * @param data - Compressed data of the object stream, as Latin-1 characters.
 * @returns The source of every object that the stream holds, by its number.
 * @throws If the data is not compressed with the Flate method.
 */
function readObjectStream(dictionary: string, data: string): Map<number, string> {
  const content = inflateSync(Buffer.from(data, 'latin1')).toString('latin1')
  const first = Number(/\/First\s+(\d+)/.exec(dictionary)?.[1])
  const numbersAndOffsets = [...content.slice(0, first).matchAll(/(\d+)\s+(\d+)/g)].map(
    ([, number, offset]) => ({ number: Number(number), start: first + Number(offset) }),
  )
  return new Map(
    numbersAndOffsets.map(({ number, start }, index) => [
      number,
      content.slice(start, numbersAndOffsets[index + 1]?.start).trim(),
    ]),
  )
}

/**
 * Reads a string entry of a dictionary, e.g. the title `/Title` of the document information or the
 * name `/TU` of a form field.
 *
 * @param dictionary - Source of the dictionary.
 * @param key - Key of the entry, without its slash.
 * @returns The text of the string, or nothing if the dictionary has no such string entry.
 */
export function readPdfString(dictionary: string, key: string): string | undefined {
  const entry = new RegExp(`/${key}${KEY_END}\\s*(\\(|<(?!<))`).exec(dictionary)
  if (!entry) {
    return undefined
  }
  const start = entry.index + entry[0].length
  const bytes =
    entry[1] === '('
      ? readLiteralString(dictionary, start)
      : readHexadecimalString(dictionary, start)
  return decodeTextString(bytes)
}

/**
 * Reads the bytes of a literal string, which parentheses enclose.
 *
 * @param source - Source that contains the string.
 * @param start - Position of the first character after the opening parenthesis.
 * @returns The bytes of the string, as Latin-1 characters.
 */
function readLiteralString(source: string, start: number): string {
  let depth = 1
  let end = start
  while (end < source.length) {
    const character = source[end]
    if (character === '\\') {
      end += 1
    } else if (character === '(') {
      depth += 1
    } else if (character === ')') {
      depth -= 1
      if (depth === 0) {
        break
      }
    }
    end += 1
  }
  return unescapePdfString(source.slice(start, end))
}

/**
 * Replaces the escape sequences of a literal string with the bytes that they stand for, e.g. in the
 * text that a content stream shows.
 *
 * @param body - Characters of the string between its parentheses, as Latin-1 characters.
 * @returns The bytes of the string, as Latin-1 characters.
 */
export function unescapePdfString(body: string): string {
  return body.replace(ESCAPE_SEQUENCE, unescapeCharacter)
}

/**
 * Replaces an escape sequence of a literal string with the byte that it stands for.
 *
 * @param _sequence - The whole escape sequence.
 * @param octal - Octal code of the byte, if the sequence is one.
 * @param lineBreak - Escaped line break, which continues the string on the next line.
 * @param character - Escaped character, if the sequence is neither octal nor a line break.
 * @returns The byte, as a Latin-1 character, or nothing for an escaped line break.
 */
function unescapeCharacter(
  _sequence: string,
  octal: string | undefined,
  lineBreak: string | undefined,
  character: string,
): string {
  if (octal) {
    return String.fromCharCode(parseInt(octal, 8) % 256)
  }
  return lineBreak ? '' : (ESCAPED_CHARACTERS[character] ?? character)
}

/**
 * Reads the bytes of a hexadecimal string, which angle brackets enclose.
 *
 * @param source - Source that contains the string.
 * @param start - Position of the first character after the opening angle bracket.
 * @returns The bytes of the string, as Latin-1 characters.
 */
function readHexadecimalString(source: string, start: number): string {
  const digits = source.slice(start, source.indexOf('>', start)).replace(/\s/g, '')
  return Buffer.from(digits.padEnd(Math.ceil(digits.length / 2) * 2, '0'), 'hex').toString('latin1')
}

/**
 * Decodes the bytes of a text string, which is in UTF-16 if it starts with a byte order mark, or
 * else in PDFDocEncoding.
 *
 * @param bytes - Bytes of the string, as Latin-1 characters.
 * @returns The text of the string.
 */
function decodeTextString(bytes: string): string {
  if (!bytes.startsWith(UTF_16_BYTE_ORDER_MARK)) {
    return [...bytes]
      .map((byte) => PDF_DOC_ENCODING_DIFFERENCES[byte.charCodeAt(0)] ?? byte)
      .join('')
  }
  let text = ''
  for (let index = UTF_16_BYTE_ORDER_MARK.length; index + 1 < bytes.length; index += 2) {
    text += String.fromCharCode(bytes.charCodeAt(index) * 256 + bytes.charCodeAt(index + 1))
  }
  return text
}

/**
 * Reads an entry of a dictionary that refers to another object, e.g. the catalog `/Root` of the
 * trailer.
 *
 * @param dictionary - Source of the dictionary.
 * @param key - Key of the entry, without its slash.
 * @returns The number of the object that the entry refers to, or nothing if the dictionary has no
 *   such reference.
 */
export function readPdfReference(dictionary: string, key: string): number | undefined {
  const reference = new RegExp(`/${key}${KEY_END}\\s*(\\d+)\\s+\\d+\\s+R\\b`).exec(dictionary)
  return reference ? Number(reference[1]) : undefined
}
