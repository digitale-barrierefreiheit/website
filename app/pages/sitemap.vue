<script setup lang="ts">
/**
 * Sitemap of the website, which lists all of its pages in their structure, and below them the portals
 * of the association beside it.
 */
import { usePageMetadata } from '~/composables/usePageMetadata'
import Content from '~/components/layout/Content.vue'
import Heading from '~/components/content/sitemap/Heading.vue'
import Portals from '~/components/content/sitemap/Portals.vue'
import Sitemap from '~/components/content/sitemap/Sitemap.vue'

usePageMetadata({
  title: 'Seitenübersicht – Digitale Barrierefreiheit e.V.',
  description:
    'Hier findest du alle Seiten von Digitale Barrierefreiheit e.V. auf einen Blick, dazu unser Design-System und die Portale für Mitglieder.',
})
</script>

<template>
  <article>
    <Heading />
    <Content>
      <Sitemap />
      <Portals />
    </Content>
  </article>
</template>
