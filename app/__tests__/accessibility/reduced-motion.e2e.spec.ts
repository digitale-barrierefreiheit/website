/**
 * Checks that nothing on the pages of the built site moves when the user prefers reduced motion,
 * as WCAG success criterion 2.3.3 Animation from Interactions requires: no element animates, and
 * no element transitions its position, size or rotation. Motion can cause dizziness and nausea, for
 * example in people with vestibular disorders.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

/**
 * Screen sizes on which the pages are checked, because some elements, such as the menu button,
 * exist only on one of them.
 */
const VIEWPORTS = [
  { name: 'wide', width: 1280, height: 720 },
  { name: 'narrow', width: 320, height: 640 },
] as const

/**
 * Finds the elements of the current page, including their `::before` and `::after` pseudo-elements,
 * that move: they run an animation or transition a property that moves, scales or rotates them.
 * Runs in the browser.
 *
 * @returns Tag name and classes of every moving element with the moving property, e.g.
 *   `span.hamburger-line: transition of all`.
 */
function findMovingElements(): string[] {
  /**
   * CSS properties whose transition moves, scales or rotates an element. `all` includes them.
   */
  const MOVING_PROPERTIES = new Set([
    'all',
    'transform',
    'translate',
    'rotate',
    'scale',
    'inset',
    'top',
    'right',
    'bottom',
    'left',
    'margin',
    'width',
    'height',
  ])

  /**
   * Tells whether a list of CSS durations contains one longer than zero.
   *
   * @param durations - Value of a duration property, e.g. `0s, 0.3s`.
   * @returns `true` if one of the durations is longer than zero.
   */
  function lastsLongerThanZero(durations: string): boolean {
    return durations.split(',').some((duration) => parseFloat(duration) > 0)
  }

  /**
   * Describes the motions of an element or pseudo-element.
   *
   * @param style - Computed style of the element or pseudo-element.
   * @returns The animation and every moving transition of the element.
   */
  function describeMotions(style: CSSStyleDeclaration): string[] {
    const motions: string[] = []
    if (style.animationName !== 'none' && lastsLongerThanZero(style.animationDuration)) {
      motions.push(`animation ${style.animationName}`)
    }
    const durations = style.transitionDuration.split(',')
    style.transitionProperty.split(',').forEach((property, index) => {
      const duration = durations[index % durations.length] ?? '0s'
      if (MOVING_PROPERTIES.has(property.trim()) && lastsLongerThanZero(duration)) {
        motions.push(`transition of ${property.trim()}`)
      }
    })
    return motions
  }

  return [...document.querySelectorAll('*')].flatMap((element) => {
    const name = [element.tagName.toLowerCase(), ...element.classList].join('.')
    return [null, '::before', '::after'].flatMap((pseudoElement) =>
      describeMotions(getComputedStyle(element, pseudoElement)).map(
        (motion) => `${name}${pseudoElement ?? ''}: ${motion}`,
      ),
    )
  })
}

for (const viewport of VIEWPORTS) {
  test.describe(`with reduced motion on a ${viewport.name} screen`, () => {
    test.use({
      reducedMotion: 'reduce',
      viewport: { width: viewport.width, height: viewport.height },
    })

    for (const path of TEST_URLS) {
      test(`${path} moves nothing`, async ({ page }) => {
        const response = await page.goto(path, { waitUntil: 'networkidle' })
        expect(response?.status()).toBe(200)

        expect(await page.evaluate(findMovingElements)).toEqual([])
      })
    }
  })
}
