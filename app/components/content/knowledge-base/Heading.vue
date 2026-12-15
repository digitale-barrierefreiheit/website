<script lang="ts" setup>
/**
 * Header of the overview of the knowledge base with a lead on what its articles show.
 */
import PageHeader from '~/components/layout/PageHeader.vue'
import headerImage from '~/assets/images/kb/professor.webp'
</script>

<template>
  <PageHeader :image="{ src: headerImage, width: 1050, height: 700, focus: '70% 20%' }">
    <template #title>Wissenswertes</template>
    <p>
      Es gibt viele Angebote, die Barrierefreiheit versprechen. Doch nicht alle sind nachhaltig und
      effektiv. Wir zeigen, wie Barrieren wirklich &uuml;berwunden werden k&ouml;nnen.
    </p>
  </PageHeader>
</template>
