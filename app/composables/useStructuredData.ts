/**
 * Structured data of a page for search engines.
 *
 * @module
 */
import { computed, toValue, type MaybeRefOrGetter } from 'vue'
import { useHead } from '#imports'
import { toJsonLd, type StructuredDataNode } from '~/structured-data'

/**
 * Adds structured data in JSON-LD to the current page, from which search engines learn what the
 * page is about and who publishes it.
 *
 * @param nodes - Nodes that describe the page, or a ref or getter of them that follows reactive
 *   state such as the current route.
 */
export function useStructuredData(nodes: MaybeRefOrGetter<readonly StructuredDataNode[]>): void {
  useHead({
    script: [
      {
        type: 'application/ld+json',
        innerHTML: computed(() => toJsonLd(toValue(nodes))),
      },
    ],
  })
}
