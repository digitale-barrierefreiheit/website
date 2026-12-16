<script lang="ts" setup>
/**
 * Overview of the knowledge base with teasers of its articles.
 */
import { usePageMetadata } from '~/composables/usePageMetadata'
import Heading from '~/components/content/knowledge-base/Heading.vue'
import ArticleTeasers from '~/components/content/knowledge-base/ArticleTeasers.vue'

usePageMetadata({
  title: 'Wissenswertes – Digitale Barrierefreiheit e.V.',
  description:
    'Wissenswertes zur digitalen Barrierefreiheit: was sie bedeutet, warum Overlay-Tools keine Lösung sind und wer bei der Prüfung von Barrierefreiheit hilft.',
})
</script>

<template>
  <div>
    <Heading />
    <ArticleTeasers />
  </div>
</template>
