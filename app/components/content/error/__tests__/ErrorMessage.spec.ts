/**
 * Checks the message of the error page: it names the error in its main heading, explains it in
 * plain words and links to the pages from where visitors find their way on.
 *
 * @module
 */
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { describe, expect, it } from 'vitest'
import ErrorMessage from '../ErrorMessage.vue'

/**
 * Mounts the message for an error.
 *
 * @param status - HTTP status code of the error.
 * @returns The rendered message.
 */
async function mountMessage(status: number) {
  return mountSuspended(ErrorMessage, { props: { status } })
}

describe('ErrorMessage', () => {
  it('tells visitors in its main heading that the page does not exist', async () => {
    const message = await mountMessage(404)

    expect(message.findAll('h1').map((heading) => heading.text())).toEqual(['Seite nicht gefunden'])
  })

  it('explains that the address of the page may have changed', async () => {
    const message = await mountMessage(404)

    expect(message.text()).toContain('Vielleicht hat sich ihre Adresse geändert.')
  })

  it('tells visitors in its main heading that another error occurred', async () => {
    const message = await mountMessage(500)

    expect(message.findAll('h1').map((heading) => heading.text())).toEqual([
      'Ein Fehler ist aufgetreten',
    ])
  })

  it('asks visitors to try again later after another error', async () => {
    const message = await mountMessage(500)

    expect(message.text()).toContain('Bitte versuche es später noch einmal.')
  })

  it('links to the home page and to the knowledge base', async () => {
    const message = await mountMessage(404)

    expect(
      message.findAll('a').map((link) => ({ name: link.text(), href: link.attributes('href') })),
    ).toEqual([
      { name: 'Zur Startseite', href: '/' },
      { name: 'Wissenswertes über digitale Barrierefreiheit', href: '/kb' },
    ])
  })
})
