<script setup lang="ts">
/**
 * Accessibility statement of the website: how far it conforms to the requirements, how the
 * statement was made, how to report barriers and where to turn for conciliation.
 */
import { usePageMetadata } from '~/composables/usePageMetadata'
import RunningText from '~/components/layout/RunningText.vue'
import Heading from '~/components/content/accessibility-statement/Heading.vue'
import Scope from '~/components/content/accessibility-statement/Scope.vue'
import ConformanceStatus from '~/components/content/accessibility-statement/ConformanceStatus.vue'
import Evaluation from '~/components/content/accessibility-statement/Evaluation.vue'
import Feedback from '~/components/content/accessibility-statement/Feedback.vue'
import Conciliation from '~/components/content/accessibility-statement/Conciliation.vue'

usePageMetadata({
  title: 'Erklärung zur Barrierefreiheit – Digitale Barrierefreiheit e.V.',
  description:
    'Erklärung zur Barrierefreiheit unserer Website: wie weit sie WCAG 2.2 und EN 301 549 erfüllt, wie wir das prüfen und wie du uns eine Barriere meldest.',
})
</script>

<template>
  <article>
    <Heading />
    <RunningText>
      <Scope />
      <ConformanceStatus />
      <Evaluation />
      <Feedback />
      <Conciliation />
    </RunningText>
  </article>
</template>
