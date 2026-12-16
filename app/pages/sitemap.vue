<script setup lang="ts">
/**
 * Sitemap of the website, which lists all of its pages in their structure.
 */
import { useHead } from '#imports'
import Content from '~/components/layout/Content.vue'
import Heading from '~/components/content/sitemap/Heading.vue'
import Sitemap from '~/components/content/sitemap/Sitemap.vue'

useHead({ title: 'Seitenübersicht – Digitale Barrierefreiheit e.V.' })
</script>

<template>
  <article>
    <Heading />
    <Content>
      <Sitemap />
    </Content>
  </article>
</template>
