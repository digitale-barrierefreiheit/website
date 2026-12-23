<script setup lang="ts">
/**
 * Sitemap of the website: a navigation that links to every page in the structure of the website.
 */
import { buildSitemap } from '~/sitemap'
import SitemapTree from './SitemapTree.vue'

/**
 * Tree of all pages of the website, starting with the home page.
 */
const sitemap = buildSitemap()
</script>

<template>
  <SitemapTree label="Seiten&uuml;bersicht" :pages="[sitemap]" />
</template>
