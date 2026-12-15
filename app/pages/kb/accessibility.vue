<script lang="ts" setup>
/**
 * Article of the knowledge base about what digital accessibility is and whom it concerns.
 */
import { useHead } from '#imports'
import PaleBlueBar from '~/components/layout/PaleBlueBar.vue'
import Heading from '~/components/content/knowledge-base/accessibility/Heading.vue'
import AccessibilityConcernsUs from '~/components/content/knowledge-base/accessibility/AccessibilityConcernsUs.vue'
import WhyItAffectsSoMany from '~/components/content/knowledge-base/accessibility/WhyItAffectsSoMany.vue'

useHead({ title: 'Barrierefreiheit – Digitale Barrierefreiheit e.V.' })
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
