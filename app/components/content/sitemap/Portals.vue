<script setup lang="ts">
/**
 * Portals of the association beside the website, such as the manual of its design system: a section
 * with a navigation that links to their pages and says who can open them.
 */
import { PORTALS } from '~/portals'
import SitemapTree from './SitemapTree.vue'
</script>

<template>
  <section class="portals">
    <h2>Interne Portale und Dokumente</h2>
    <SitemapTree label="Interne Portale und Dokumente" :pages="PORTALS" />
  </section>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.portals h2 {
  @apply mb-6;
}
</style>
