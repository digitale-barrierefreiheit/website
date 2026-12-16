<script setup lang="ts">
/**
 * Register of conformance reports: the report of the website and the reports of the services of
 * other providers that visitors reach through it.
 */
import { useHead } from '#imports'
import RunningText from '~/components/layout/RunningText.vue'
import Heading from '~/components/content/conformance-reports/Heading.vue'
import WebsiteReport from '~/components/content/conformance-reports/WebsiteReport.vue'
import ThirdPartyReports from '~/components/content/conformance-reports/ThirdPartyReports.vue'

useHead({ title: 'Konformitätsberichte – Digitale Barrierefreiheit e.V.' })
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
