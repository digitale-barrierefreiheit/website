<script setup lang="ts">
/**
 * Accessibility statement of the website: how far it conforms to the requirements, which content
 * is not yet accessible, how to report barriers and where to turn for conciliation.
 */
import { useHead } from '#imports'
import RunningText from '~/components/layout/RunningText.vue'
import Heading from '~/components/content/accessibility-statement/Heading.vue'
import Scope from '~/components/content/accessibility-statement/Scope.vue'
import ConformanceStatus from '~/components/content/accessibility-statement/ConformanceStatus.vue'
import KnownBarriers from '~/components/content/accessibility-statement/KnownBarriers.vue'
import Evaluation from '~/components/content/accessibility-statement/Evaluation.vue'
import Feedback from '~/components/content/accessibility-statement/Feedback.vue'
import Conciliation from '~/components/content/accessibility-statement/Conciliation.vue'

useHead({ title: 'Erklärung zur Barrierefreiheit – Digitale Barrierefreiheit e.V.' })
</script>

<template>
  <article>
    <Heading />
    <RunningText>
      <Scope />
      <ConformanceStatus />
      <KnownBarriers />
      <Evaluation />
      <Feedback />
      <Conciliation />
    </RunningText>
  </article>
</template>
