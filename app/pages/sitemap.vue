<script setup lang="ts">
/**
 * Sitemap of the website, which lists all of its pages in their structure.
 */
import { usePageMetadata } from '~/composables/usePageMetadata'
import Content from '~/components/layout/Content.vue'
import Heading from '~/components/content/sitemap/Heading.vue'
import Sitemap from '~/components/content/sitemap/Sitemap.vue'

usePageMetadata({
  title: 'Seitenübersicht – Digitale Barrierefreiheit e.V.',
  description:
    'Seitenübersicht: Hier findest du alle Seiten von Digitale Barrierefreiheit e.V. auf einen Blick, vom Wissen über Barrierefreiheit bis zum Impressum.',
})
</script>

<template>
  <article>
    <Heading />
    <Content>
      <Sitemap />
    </Content>
  </article>
</template>
