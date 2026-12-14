/**
 * Checks that no page of the built site loads resources from third-party servers, which would pass
 * the visitor's IP address to them.
 *
 * @module
 */
import { expect, test } from '@playwright/test'
import { TEST_URLS } from '../routes'

for (const path of TEST_URLS) {
  test(`${path} loads resources only from its own server`, async ({ page, baseURL }) => {
    const thirdPartyRequests: string[] = []
    page.on('request', (request) => {
      if (new URL(request.url()).origin !== baseURL) {
        thirdPartyRequests.push(request.url())
      }
    })

    await page.goto(path, { waitUntil: 'networkidle' })

    expect(thirdPartyRequests).toEqual([])
  })
}
