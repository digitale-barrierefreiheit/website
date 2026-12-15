<script lang="ts" setup>
/**
 * Header of the article that compares providers of accessibility audits: its title and a lead
 * that sums up what the comparison shows.
 */
import PageHeader from '~/components/layout/PageHeader.vue'
import headerImage from '~/assets/images/kb/accessibility-providers/anbietervergleich.webp'
</script>

<template>
  <PageHeader :image="{ src: headerImage, width: 1398, height: 1024 }">
    <template #title>Anbietervergleich Barrierefreiheit</template>
    <p>
      Wir haben nachgefragt und zeigen, welche Dienstleister wirklich helfen, Barrieren abzubauen.
    </p>
  </PageHeader>
</template>
