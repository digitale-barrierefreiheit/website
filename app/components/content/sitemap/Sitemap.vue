<script setup lang="ts">
/**
 * Sitemap of the website: a navigation that links to every page and lists the pages below a page
 * inside its entry, so that the structure of the website is clear even without styles.
 */
import { buildSitemap } from '~/sitemap'
import SitemapEntry from './SitemapEntry.vue'

/**
 * Tree of all pages of the website, starting with the home page.
 */
const sitemap = buildSitemap()
</script>

<template>
  <nav class="sitemap" aria-label="Seiten&uuml;bersicht">
    <ul>
      <SitemapEntry :page="sitemap" />
    </ul>
  </nav>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.sitemap {
  @apply pb-section;
}
</style>
