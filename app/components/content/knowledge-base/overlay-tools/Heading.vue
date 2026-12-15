<script lang="ts" setup>
/**
 * Header of the article about overlay tools: its title and a lead that sums up why overlay tools
 * do not make websites accessible.
 */
import PageHeader from '~/components/layout/PageHeader.vue'
import headerImage from '~/assets/images/kb/overlay-tools/overlaysheader.webp'
</script>

<template>
  <PageHeader :image="{ src: headerImage, width: 1536, height: 1024 }">
    <template #title>Overlay-Tools im Check: Schnelll&ouml;sung mit Nebenwirkungen</template>
    <p>
      Overlay-Tools wirken auf den ersten Blick hilfreich - doch sie schaffen keine echte
      Barrierefreiheit und k&ouml;nnen bestehende Probleme sogar versch&auml;rfen.
    </p>
  </PageHeader>
</template>
