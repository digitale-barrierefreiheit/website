<script setup lang="ts">
/**
 * Legal notice ("Impressum") of the website: who provides it, who represents the association and
 * how to reach it.
 */
import { useHead } from '#imports'
import RunningText from '~/components/layout/RunningText.vue'
import Heading from '~/components/content/legal-notice/Heading.vue'
import ProviderIdentification from '~/components/content/legal-notice/ProviderIdentification.vue'
import Officers from '~/components/content/legal-notice/Officers.vue'
import Trademarks from '~/components/content/legal-notice/Trademarks.vue'

useHead({ title: 'Impressum – Digitale Barrierefreiheit e.V.' })
</script>

<template>
  <article>
    <Heading />
    <RunningText>
      <ProviderIdentification />
      <Officers />
      <Trademarks />
    </RunningText>
  </article>
</template>
