<script setup lang="ts">
/**
 * Conformance report of the website, which rates every criterion of WCAG 2.2 and every clause of EN
 * 301 549 following the VPAT® 2.5Rev EU.
 */
import { usePageMetadata } from '~/composables/usePageMetadata'
import RunningText from '~/components/layout/RunningText.vue'
import Heading from '~/components/content/conformance-reports/website/Heading.vue'
import ReportDetails from '~/components/content/conformance-reports/website/ReportDetails.vue'
import ConformanceTerms from '~/components/content/conformance-reports/website/ConformanceTerms.vue'
import WcagResults from '~/components/content/conformance-reports/website/WcagResults.vue'
import En301549Results from '~/components/content/conformance-reports/website/En301549Results.vue'
import LegalDisclaimer from '~/components/content/conformance-reports/website/LegalDisclaimer.vue'

usePageMetadata({
  title: 'Konformitätsbericht der Website – Digitale Barrierefreiheit e.V.',
  description:
    'Konformitätsbericht unserer Website nach der Vorlage VPAT® 2.5Rev EU: die Bewertung jedes Erfolgskriteriums der WCAG 2.2 und jeder Anforderung der EN 301 549.',
})
</script>

<template>
  <article>
    <Heading />
    <RunningText>
      <ReportDetails />
      <ConformanceTerms />
      <WcagResults />
      <En301549Results />
      <LegalDisclaimer />
    </RunningText>
  </article>
</template>
