/**
 * Checks the error page, which Nuxt shows instead of a page that does not exist or cannot be
 * shown: it shows its message in the main content between the header and the footer of the
 * website, names the error in the title of the page and keeps search engines from indexing it.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it, vi } from 'vitest'
import { createError } from '#imports'
import ErrorPage from '../error.vue'

/**
 * Mounts the error page for an error.
 *
 * @param status - HTTP status code of the error.
 * @returns The rendered error page.
 */
async function mountErrorPage(status: number) {
  return mountSuspended(ErrorPage, { props: { error: createError({ status }) } })
}

describe('error page', () => {
  it('shows its message as the main content of the page', async () => {
    const page = await mountErrorPage(404)

    expect(page.findAll('main h1').map((heading) => heading.text())).toEqual([
      'Seite nicht gefunden',
    ])
  })

  it('keeps the navigation of the website in the header and the footer', async () => {
    const page = await mountErrorPage(404)

    expect(page.find('header nav[aria-label="Hauptnavigation"]').exists()).toBe(true)
    expect(page.find('footer address').exists()).toBe(true)
  })

  it('names a page that does not exist in the title of the page', async () => {
    await mountErrorPage(404)

    await vi.waitFor(() =>
      expect(document.title).toBe('Seite nicht gefunden – Digitale Barrierefreiheit e.V.'),
    )
  })

  it('names another error in the title of the page', async () => {
    await mountErrorPage(500)

    await vi.waitFor(() =>
      expect(document.title).toBe('Ein Fehler ist aufgetreten – Digitale Barrierefreiheit e.V.'),
    )
  })

  it('keeps search engines from indexing it', async () => {
    await mountErrorPage(404)

    await vi.waitFor(() =>
      expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe(
        'noindex',
      ),
    )
  })
})
