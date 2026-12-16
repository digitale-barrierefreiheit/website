/**
 * Reader of the text that the structure elements of a tagged PDF file contain, as screen readers
 * read it: through the marked content of the pages that the elements refer to, without artifacts.
 * It reads the characters of simple fonts in WinAnsiEncoding, as Word exports German text, as
 * Latin-1 characters, which agree for all letters of German texts.
 *
 * @module
 */
import { inflateSync } from 'node:zlib'
import { PDF_REFERENCE } from './pdf-documents'
import { type PdfFile, readPdfReference, unescapePdfString } from './pdf-objects'

/**
 * Token of a content stream that the reader needs: the start of a marked-content sequence with its
 * tag and its properties, its end, or a string that a text operator shows.
 */
const CONTENT_TOKEN =
  /\/([^\s/<>[\]()]+)\s*(?:<<((?:<[^<>]*>|[^<>])*)>>|\/[^\s/<>[\]()]+)\s*BDC\b|\/([^\s/<>[\]()]+)\s*BMC\b|\bEMC\b|\(((?:\\[\s\S]|[^\\)])*)\)|<([0-9A-Fa-f\s]*)>/g

/**
 * Marked-content identifier in the properties of a marked-content sequence, e.g. `/MCID 3`.
 */
const MARKED_CONTENT_IDENTIFIER = /\/MCID\s+(\d+)/

/**
 * Structure type of a structure element, e.g. `/S /LBody`, which marked-content and object
 * references lack.
 */
const STRUCTURE_TYPE = /\/S\s*\/[^\s/<>[\]()]/

/**
 * Tag of marked content that is no part of the structure, e.g. a running header.
 */
const ARTIFACT = 'Artifact'

/**
 * Content of a structure element, as its entry `/K` holds it: the value of the entry, an array or
 * a single kid.
 */
const ELEMENT_CONTENT = /\/K(?=[\s[<\d])\s*(\[[^\]]*\]|<<[^>]*>>|\d+\s+\d+\s+R\b|\d+)/

/**
 * Kid of a structure element: a marked-content reference in a dictionary, a reference to another
 * object or a marked-content identifier on the page of the element.
 */
const ELEMENT_KID = /<<([^>]*)>>|(\d+)\s+\d+\s+R\b|(\d+)/g

/**
 * Marked-content sequence that is open at a point of a content stream: its identifier, the tag of
 * an artifact, or nothing for other sequences.
 */
type OpenSequence = number | typeof ARTIFACT | undefined

/**
 * Reads the text of every marked-content sequence of a content stream.
 *
 * @param content - Uncompressed operators of the content stream, as Latin-1 characters.
 * @returns The text that every sequence with a marked-content identifier shows, by its identifier,
 *   without the text of artifacts.
 */
export function readMarkedContent(content: string): Map<number, string> {
  const texts = new Map<number, string>()
  const openSequences: OpenSequence[] = []
  for (const [token, tag, properties, simpleTag, literal, hexadecimal] of content.matchAll(
    CONTENT_TOKEN,
  )) {
    if (tag !== undefined) {
      const identifier = MARKED_CONTENT_IDENTIFIER.exec(properties ?? '')?.[1]
      openSequences.push(
        tag === ARTIFACT ? ARTIFACT : identifier === undefined ? undefined : Number(identifier),
      )
    } else if (simpleTag !== undefined) {
      openSequences.push(simpleTag === ARTIFACT ? ARTIFACT : undefined)
    } else if (token === 'EMC') {
      openSequences.pop()
    } else {
      const owner = openSequences.findLast((sequence) => sequence !== undefined)
      if (typeof owner === 'number') {
        const text =
          literal !== undefined
            ? unescapePdfString(literal)
            : Buffer.from((hexadecimal ?? '').replace(/\s/g, ''), 'hex').toString('latin1')
        texts.set(owner, (texts.get(owner) ?? '') + text)
      }
    }
  }
  return texts
}

/**
 * Creates a reader of the text of the structure elements of a tagged PDF file.
 *
 * @param file - Objects and streams of the PDF file.
 * @returns A function that reads the text of a structure element and of all its descendants by the
 *   number of its object, in the order of the structure.
 */
export function readTaggedText(file: PdfFile): (element: number) => string {
  const textsOfPages = new Map<number, Map<number, string>>()

  /**
   * Reads the text of the marked content of a page, once for every page.
   *
   * @param page - Number of the object of the page.
   * @returns The text of every marked-content sequence of the page, by its identifier.
   */
  function readPage(page: number): Map<number, string> {
    const known = textsOfPages.get(page)
    if (known) {
      return known
    }
    const contents = /\/Contents\s*(\[[^\]]*\]|\d+\s+\d+\s+R\b)/.exec(file.objects.get(page) ?? '')
    const content = [...(contents?.[1] ?? '').matchAll(PDF_REFERENCE)]
      .map(([, number]) => readStream(Number(number)))
      .join('\n')
    const texts = readMarkedContent(content)
    textsOfPages.set(page, texts)
    return texts
  }

  /**
   * Reads the data of a content stream, uncompressed if it is compressed with the Flate method.
   *
   * @param number - Number of the stream object.
   * @returns The operators of the stream, as Latin-1 characters.
   */
  function readStream(number: number): string {
    const data = file.streams.get(number) ?? ''
    return /\/FlateDecode\b/.test(file.objects.get(number) ?? '')
      ? inflateSync(Buffer.from(data, 'latin1')).toString('latin1')
      : data
  }

  /**
   * Reads the text of a structure element and of all its descendants.
   *
   * @param element - Number of the object of the element.
   * @returns The text, which is empty if the element has no content.
   */
  function readElement(element: number): string {
    const source = file.objects.get(element) ?? ''
    const content = ELEMENT_CONTENT.exec(source)
    const page = readPdfReference(source.replace(content?.[0] ?? '', ''), 'Pg')
    let text = ''
    for (const [, reference, object, identifier] of (content?.[1] ?? '').matchAll(ELEMENT_KID)) {
      if (identifier !== undefined) {
        text += readPage(page ?? -1).get(Number(identifier)) ?? ''
      } else {
        text += readKid(reference ?? file.objects.get(Number(object)) ?? '', Number(object))
      }
    }
    return text
  }

  /**
   * Reads the text of a kid of a structure element that a dictionary or a reference describes.
   *
   * @param kid - Source of the dictionary of the kid.
   * @param number - Number of the object of the kid, if it is an indirect object.
   * @returns The text of a marked-content reference or of a structure element, or nothing for an
   *   object reference, e.g. to an annotation.
   */
  function readKid(kid: string, number: number): string {
    if (STRUCTURE_TYPE.test(kid)) {
      return readElement(number)
    }
    const identifier = MARKED_CONTENT_IDENTIFIER.exec(kid)?.[1]
    return identifier === undefined
      ? ''
      : (readPage(readPdfReference(kid, 'Pg') ?? -1).get(Number(identifier)) ?? '')
  }

  return readElement
}
