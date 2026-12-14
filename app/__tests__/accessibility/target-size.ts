/**
 * Assertion about the size of targets such as links and buttons for the end-to-end tests, as WCAG
 * success criterion 2.5.5 Target Size (Enhanced) requires.
 *
 * @module
 */
import { expect, type Locator } from '@playwright/test'

/**
 * Smallest width and height in CSS pixels of a target that WCAG success criterion 2.5.5 Target
 * Size (Enhanced) allows.
 */
export const MINIMUM_TARGET_SIZE = 44

/**
 * Asserts that a target is at least {@link MINIMUM_TARGET_SIZE} CSS pixels wide and high.
 *
 * @param target - Locator of the link, button or other target.
 * @throws If the target is not rendered or is smaller than the minimum size.
 */
export async function expectEnhancedTargetSize(target: Locator): Promise<void> {
  const box = await target.boundingBox()

  expect(box?.width).toBeGreaterThanOrEqual(MINIMUM_TARGET_SIZE)
  expect(box?.height).toBeGreaterThanOrEqual(MINIMUM_TARGET_SIZE)
}
