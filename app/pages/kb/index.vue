<script lang="ts" setup>
/**
 * Overview of the knowledge base with teasers of its articles.
 */
import { useHead } from '#imports'
import Heading from '~/components/content/knowledge-base/Heading.vue'
import ArticleTeasers from '~/components/content/knowledge-base/ArticleTeasers.vue'

useHead({ title: 'Wissenswertes – Digitale Barrierefreiheit e.V.' })
</script>

<template>
  <div>
    <Heading />
    <ArticleTeasers />
  </div>
</template>
