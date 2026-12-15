<script setup lang="ts">
/**
 * Entry of the sitemap: a link to a page and, inside the entry, the entries of the pages below it.
 */
import { NuxtLink } from '#components'
import type { SitemapPage } from '~/sitemap'

defineProps<{
  /** Page to which the entry links. */
  page: SitemapPage
}>()
</script>

<template>
  <li class="sitemap-entry">
    <NuxtLink :to="page.path">{{ page.name }}</NuxtLink>
    <ul v-if="page.subpages.length > 0">
      <SitemapEntry v-for="subpage in page.subpages" :key="subpage.path" :page="subpage" />
    </ul>
  </li>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.sitemap-entry > a {
  @apply inline-flex items-center min-h-11;
}
</style>
