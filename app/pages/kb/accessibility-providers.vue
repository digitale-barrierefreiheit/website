<script lang="ts" setup>
/**
 * Article of the knowledge base that compares providers of accessibility audits.
 */
import { useHead } from '#imports'
import BlueBar from '@/components/layout/BlueBar.vue'

import Heading from '@/components/content/knowledge-base/accessibility-providers/Heading.vue'
import Introduction from '@/components/content/knowledge-base/accessibility-providers/Introduction.vue'
import StepsToAccessibility from '@/components/content/knowledge-base/accessibility-providers/StepsToAccessibility.vue'
import WhoChecks from '@/components/content/knowledge-base/accessibility-providers/WhoChecks.vue'

useHead({ title: 'Anbietervergleich Barrierefreiheit – Digitale Barrierefreiheit e.V.' })
</script>

<template>
  <article>
    <Heading />
    <Introduction />
    <BlueBar>
      <StepsToAccessibility />
    </BlueBar>
    <WhoChecks />
  </article>
</template>
