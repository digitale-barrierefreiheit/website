<script lang="ts" setup>
/**
 * Article of the knowledge base about what digital accessibility is and whom it concerns.
 */
import { usePageMetadata } from '~/composables/usePageMetadata'
import PaleBlueBar from '~/components/layout/PaleBlueBar.vue'
import Heading from '~/components/content/knowledge-base/accessibility/Heading.vue'
import AccessibilityConcernsUs from '~/components/content/knowledge-base/accessibility/AccessibilityConcernsUs.vue'
import WhyItAffectsSoMany from '~/components/content/knowledge-base/accessibility/WhyItAffectsSoMany.vue'

usePageMetadata({
  title: 'Barrierefreiheit – Digitale Barrierefreiheit e.V.',
  description:
    'Digitale Barrierefreiheit geht uns alle an: Barrieren beim Sehen, Hören, Bedienen und Verstehen digitaler Angebote betreffen Millionen Menschen.',
})
</script>

<template>
  <article>
    <Heading />
    <AccessibilityConcernsUs />
    <PaleBlueBar>
      <WhyItAffectsSoMany />
    </PaleBlueBar>
  </article>
</template>
