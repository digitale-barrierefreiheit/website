<script setup lang="ts">
/**
 * Entry of the sitemap: a link to a page, or the name of a chapter without a page of its own, what
 * the page is about if its name does not say so and, inside the entry, the entries of the pages below
 * it.
 */
import { NuxtLink } from '#components'
import type { SitemapPage } from '~/sitemap'

defineProps<{
  /** Page or chapter that the entry shows. */
  page: SitemapPage
}>()
</script>

<template>
  <li class="sitemap-entry">
    <NuxtLink v-if="page.path" class="name" :to="page.path" :lang="page.lang">{{
      page.name
    }}</NuxtLink>
    <span v-else class="name">{{ page.name }}</span>
    <p v-if="page.description">{{ page.description }}</p>
    <ul v-if="page.subpages?.length">
      <SitemapEntry v-for="subpage in page.subpages" :key="subpage.name" :page="subpage" />
    </ul>
  </li>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.name {
  @apply inline-flex items-center min-w-11 min-h-11 py-2;
}

.sitemap-entry p {
  @apply my-0 pb-2 max-w-reading;
}
</style>
