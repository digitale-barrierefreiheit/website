<script setup lang="ts">
/**
 * Legal notice ("Impressum") of the website: who provides it, who represents the association, how
 * to reach it, its charitable status and the trademarks of the badges of the app stores.
 */
import { usePageMetadata } from '~/composables/usePageMetadata'
import RunningText from '~/components/layout/RunningText.vue'
import Heading from '~/components/content/legal-notice/Heading.vue'
import ProviderIdentification from '~/components/content/legal-notice/ProviderIdentification.vue'
import CharitableStatus from '~/components/content/legal-notice/CharitableStatus.vue'
import Trademarks from '~/components/content/legal-notice/Trademarks.vue'

usePageMetadata({
  title: 'Impressum – Digitale Barrierefreiheit e.V.',
  description:
    'Impressum von Digitale Barrierefreiheit e.V.: wer wir sind, wer uns vertritt, wie du uns erreichst und wo wir als Verein eingetragen sind.',
})
</script>

<template>
  <article>
    <Heading />
    <RunningText>
      <ProviderIdentification />
      <CharitableStatus />
      <Trademarks />
    </RunningText>
  </article>
</template>
