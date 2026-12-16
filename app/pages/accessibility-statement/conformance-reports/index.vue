<script setup lang="ts">
/**
 * Register of conformance reports: the report of the website and the reports of the services of
 * other providers that visitors reach through it.
 */
import { usePageMetadata } from '~/composables/usePageMetadata'
import RunningText from '~/components/layout/RunningText.vue'
import Heading from '~/components/content/conformance-reports/Heading.vue'
import WebsiteReport from '~/components/content/conformance-reports/WebsiteReport.vue'
import ThirdPartyReports from '~/components/content/conformance-reports/ThirdPartyReports.vue'

usePageMetadata({
  title: 'Konformitätsberichte – Digitale Barrierefreiheit e.V.',
  description:
    'Konformitätsberichte zur Barrierefreiheit unserer Website und der Dienste anderer Anbieter, die wir nutzen, etwa unseres Mitgliederbereichs bei Microsoft.',
})
</script>

<template>
  <article>
    <Heading />
    <RunningText>
      <WebsiteReport />
      <ThirdPartyReports />
    </RunningText>
  </article>
</template>
