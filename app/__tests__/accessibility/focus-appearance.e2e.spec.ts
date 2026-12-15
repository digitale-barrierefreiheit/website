/**
 * Checks that every element of every page of the built site that the keyboard can focus shows a
 * clearly visible focus indicator, as WCAG success criterion 2.4.13 Focus Appearance requires: the
 * pixels of the indicator change their color between the unfocused and the focused state with a
 * contrast ratio of at least 3:1, and they cover at least the area of a 2 CSS pixel thick perimeter
 * of the element. The test moves the focus with the Tab key, as keyboard users do, in light and in
 * dark mode, on a wide and on a narrow screen. The skip link is exempt: it is only visible while it
 * has the focus, so its whole appearance indicates the focus.
 *
 * @module
 */
import { expect, test, type Page } from '@playwright/test'
import { loadAllImages } from '../images'
import { TEST_URLS } from '../routes'

/**
 * Lowest contrast ratio between the colors of a pixel in the focused and in the unfocused state at
 * which the pixel belongs to the focus indicator.
 */
const MINIMUM_CONTRAST = 3

/**
 * Thickness in CSS pixels of the perimeter of an element whose area the focus indicator MUST cover
 * at least.
 */
const PERIMETER_THICKNESS = 2

/**
 * Distance in CSS pixels around a focused element within which its focus indicator is searched.
 */
const SEARCH_MARGIN = 16

/**
 * Largest number of Tab key presses on a page, which ends the test if the focus never leaves the
 * page.
 */
const MAXIMUM_TAB_PRESSES = 200

/**
 * Color schemes in which the focus indicators MUST be visible.
 */
const COLOR_SCHEMES = ['light', 'dark'] as const

/**
 * Screen sizes on which the focus indicators MUST be visible: a desktop screen and the 320 CSS pixel
 * wide screen of WCAG success criterion 1.4.10 Reflow.
 */
const VIEWPORTS = [
  { name: 'wide', width: 1280, height: 720 },
  { name: 'narrow', width: 320, height: 640 },
] as const

/**
 * Rectangle on the screen in CSS pixels, measured from the top left corner of the viewport.
 */
interface ScreenArea {
  /** Distance of the left edge from the left edge of the viewport. */
  x: number
  /** Distance of the top edge from the top edge of the viewport. */
  y: number
  /** Width of the rectangle. */
  width: number
  /** Height of the rectangle. */
  height: number
}

/**
 * Element that has the keyboard focus, with the area in which its focus indicator is searched.
 */
interface FocusedElement {
  /** Tag name and text of the element, e.g. `a: Mitglied werden`. */
  name: string
  /** Whether the element is the skip link, whose whole appearance indicates the focus. */
  isSkipLink: boolean
  /** Area around the element, within which its focus indicator is searched. */
  searchArea: ScreenArea
  /**
   * Area of the part of a perimeter of the element as thick as {@link PERIMETER_THICKNESS} that lies
   * on the screen, in CSS pixels. An element taller or wider than the screen, e.g. a scrolling
   * table, shows only part of its perimeter at a time.
   */
  perimeterArea: number
}

/**
 * Describes the element that has the keyboard focus and scrolls it to the middle of the screen,
 * so that its whole focus indicator is on the screen, or as much of it as fits. Runs in the
 * browser.
 *
 * @param measures - Margin around the element within which its focus indicator is searched and
 *   thickness of the perimeter that the focus indicator MUST cover at least, in CSS pixels.
 * @returns The focused element, or `null` if no element of the page has the focus.
 */
function describeFocusedElement(measures: {
  searchMargin: number
  perimeterThickness: number
}): FocusedElement | null {
  const element = document.activeElement
  if (!element || element === document.body) {
    return null
  }
  element.scrollIntoView({ block: 'center', inline: 'nearest' })
  const lineBoxes = [...element.getClientRects()].filter((box) => box.width > 0 && box.height > 0)
  const boxes = lineBoxes.length > 0 ? lineBoxes : [element.getBoundingClientRect()]
  const left = Math.min(...boxes.map((box) => box.left)) - measures.searchMargin
  const top = Math.min(...boxes.map((box) => box.top)) - measures.searchMargin
  const right = Math.max(...boxes.map((box) => box.right)) + measures.searchMargin
  const bottom = Math.max(...boxes.map((box) => box.bottom)) + measures.searchMargin
  const x = Math.max(0, Math.floor(left))
  const y = Math.max(0, Math.floor(top))
  const label = element.getAttribute('aria-label') ?? element.textContent ?? ''
  const imageDescription = element.querySelector('img')?.alt ?? ''
  return {
    name: `${element.tagName.toLowerCase()}: ${(label.trim() || imageDescription).replace(/\s+/g, ' ').slice(0, 40)}`,
    isSkipLink: element.matches('a[href="#main"]'),
    searchArea: {
      x,
      y,
      width: Math.min(document.documentElement.clientWidth, Math.ceil(right)) - x,
      height: Math.min(document.documentElement.clientHeight, Math.ceil(bottom)) - y,
    },
    perimeterArea: boxes.reduce((area, box) => {
      const screenWidth = document.documentElement.clientWidth
      const screenHeight = document.documentElement.clientHeight
      const visibleWidth = Math.max(0, Math.min(box.right, screenWidth) - Math.max(box.left, 0))
      const visibleHeight = Math.max(0, Math.min(box.bottom, screenHeight) - Math.max(box.top, 0))
      const visibleHorizontalEdges = Number(box.top >= 0) + Number(box.bottom <= screenHeight)
      const visibleVerticalEdges = Number(box.left >= 0) + Number(box.right <= screenWidth)
      const visibleEdgeLength =
        visibleHorizontalEdges * visibleWidth + visibleVerticalEdges * visibleHeight
      return area + measures.perimeterThickness * visibleEdgeLength
    }, 0),
  }
}

/**
 * Counts the pixels whose color differs between two screenshots of the same area with at least a
 * given contrast ratio. Runs in the browser.
 *
 * @param comparison - The screenshots of the focused and of the unfocused state, encoded as PNG in
 *   Base64, and the lowest contrast ratio that counts.
 * @returns Number of pixels whose colors in the screenshots have at least the contrast ratio.
 */
async function countContrastingPixels(comparison: {
  focused: string
  unfocused: string
  minimumContrast: number
}): Promise<number> {
  /**
   * Decodes a screenshot into its pixels.
   *
   * @param png - Screenshot, encoded as PNG in Base64.
   * @returns Red, green, blue and alpha values of every pixel.
   */
  async function decode(png: string): Promise<Uint8ClampedArray> {
    const bytes = Uint8Array.from(atob(png), (character) => character.charCodeAt(0))
    const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/png' }), {
      colorSpaceConversion: 'none',
    })
    const canvas = new OffscreenCanvas(bitmap.width, bitmap.height)
    const context = canvas.getContext('2d') as OffscreenCanvasRenderingContext2D
    context.drawImage(bitmap, 0, 0)
    return context.getImageData(0, 0, bitmap.width, bitmap.height).data
  }

  /**
   * Calculates the relative luminance of a pixel as WCAG defines it.
   *
   * @param pixels - Red, green, blue and alpha values of pixels.
   * @param index - Index of the red value of the pixel.
   * @returns Relative luminance from 0 for black to 1 for white.
   */
  function relativeLuminance(pixels: Uint8ClampedArray, index: number): number {
    const [red, green, blue] = [0, 1, 2].map((offset) => {
      const channel = pixels[index + offset]! / 255
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    }) as [number, number, number]
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue
  }

  const [focused, unfocused] = await Promise.all([
    decode(comparison.focused),
    decode(comparison.unfocused),
  ])
  let contrastingPixels = 0
  for (let index = 0; index < focused.length; index += 4) {
    const focusedLuminance = relativeLuminance(focused, index)
    const unfocusedLuminance = relativeLuminance(unfocused, index)
    const lighter = Math.max(focusedLuminance, unfocusedLuminance)
    const darker = Math.min(focusedLuminance, unfocusedLuminance)
    if ((lighter + 0.05) / (darker + 0.05) >= comparison.minimumContrast) {
      contrastingPixels++
    }
  }
  return contrastingPixels
}

/**
 * Measures the focus indicator of the element that has the keyboard focus and removes the focus
 * from it, so that the next Tab key press moves the focus to the following element.
 *
 * @param page - Page with the focused element.
 * @param searchArea - Area around the element within which the focus indicator is searched.
 * @returns Number of CSS pixels of the focus indicator with enough contrast.
 */
async function measureFocusIndicatorAndBlur(page: Page, searchArea: ScreenArea): Promise<number> {
  const focused = await page.screenshot({ clip: searchArea, animations: 'disabled' })
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur())
  const unfocused = await page.screenshot({ clip: searchArea, animations: 'disabled' })
  return page.evaluate(countContrastingPixels, {
    focused: focused.toString('base64'),
    unfocused: unfocused.toString('base64'),
    minimumContrast: MINIMUM_CONTRAST,
  })
}

for (const colorScheme of COLOR_SCHEMES) {
  for (const viewport of VIEWPORTS) {
    test.describe(`${colorScheme} mode on a ${viewport.name} screen`, () => {
      test.use({ colorScheme, viewport: { width: viewport.width, height: viewport.height } })

      for (const path of TEST_URLS) {
        test(`${path} shows a clearly visible focus indicator`, async ({ page }) => {
          const response = await page.goto(path, { waitUntil: 'networkidle' })
          expect(response?.status()).toBe(200)
          await loadAllImages(page)

          const weakFocusIndicators: string[] = []
          let focusedElements = 0
          for (let presses = 0; presses < MAXIMUM_TAB_PRESSES; presses++) {
            await page.keyboard.press('Tab')
            const element = await page.evaluate(describeFocusedElement, {
              searchMargin: SEARCH_MARGIN,
              perimeterThickness: PERIMETER_THICKNESS,
            })
            if (!element) {
              break
            }
            focusedElements++
            const indicatorArea = await measureFocusIndicatorAndBlur(page, element.searchArea)
            if (!element.isSkipLink && indicatorArea < element.perimeterArea) {
              weakFocusIndicators.push(
                `${element.name}: ${indicatorArea} of ${Math.ceil(element.perimeterArea)} pixels`,
              )
            }
          }

          expect(focusedElements).toBeGreaterThan(0)
          expect(weakFocusIndicators).toEqual([])
        })
      }
    })
  }
}
