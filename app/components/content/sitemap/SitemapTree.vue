<script setup lang="ts">
/**
 * Navigation that links to pages and lists the pages below a page inside its entry, so that their
 * structure is clear even without styles. Its entries follow each other without gaps beyond their
 * targets, so that it reads as one overview.
 */
import type { SitemapPage } from '~/sitemap'
import SitemapEntry from './SitemapEntry.vue'

defineProps<{
  /** Accessible name of the navigation. */
  label: string
  /** Pages of the highest level. */
  pages: readonly SitemapPage[]
}>()
</script>

<template>
  <nav class="sitemap-tree" :aria-label="label">
    <ul>
      <SitemapEntry v-for="page in pages" :key="page.name" :page="page" />
    </ul>
  </nav>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.sitemap-tree {
  @apply pb-section;
}

.sitemap-tree :deep(ul) {
  @apply my-0 space-y-0;
}
</style>
