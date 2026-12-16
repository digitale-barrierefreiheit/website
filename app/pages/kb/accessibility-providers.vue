<script lang="ts" setup>
/**
 * Article of the knowledge base that compares providers of accessibility audits.
 */
import { usePageMetadata } from '~/composables/usePageMetadata'
import BlueBar from '@/components/layout/BlueBar.vue'

import Heading from '@/components/content/knowledge-base/accessibility-providers/Heading.vue'
import StepsToAccessibility from '@/components/content/knowledge-base/accessibility-providers/StepsToAccessibility.vue'
import WhoChecks from '@/components/content/knowledge-base/accessibility-providers/WhoChecks.vue'

usePageMetadata({
  title: 'Anbietervergleich Barrierefreiheit – Digitale Barrierefreiheit e.V.',
  description:
    'Anbietervergleich Barrierefreiheit: Wir haben Prüfdienstleister befragt und zeigen in sechs Schritten, wie digitale Angebote barrierefrei werden.',
})
</script>

<template>
  <article>
    <Heading />
    <BlueBar>
      <StepsToAccessibility />
    </BlueBar>
    <WhoChecks />
  </article>
</template>
