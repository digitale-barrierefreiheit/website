<script setup lang="ts">
/**
 * Breadcrumb navigation that shows where the current page lies in the structure of the website and
 * links to the pages above it, as WCAG success criterion 2.4.8 Location asks. It ends with the
 * current page, which it marks as such instead of linking to it. Search engines read the same trail
 * from its structured data and show it in their results.
 */
import { computed } from 'vue'
import { NuxtLink } from '#components'
import { useRoute } from '#imports'
import { findBreadcrumbTrail } from '~/breadcrumbs'
import { useStructuredData } from '~/composables/useStructuredData'
import { createBreadcrumbList } from '~/structured-data'

/**
 * Current route of the website.
 */
const route = useRoute()

/**
 * Pages from the home page to the current page.
 */
const trail = computed(() => findBreadcrumbTrail(route.path))

/**
 * Path of the current page, which ends the trail.
 */
const currentPath = computed(() => trail.value.at(-1)?.path)

useStructuredData(() => [createBreadcrumbList(trail.value)])
</script>

<template>
  <nav class="breadcrumbs" aria-label="Du bist hier">
    <ol>
      <li v-for="breadcrumb in trail" :key="breadcrumb.path">
        <span v-if="breadcrumb.path === currentPath" aria-current="page">{{
          breadcrumb.name
        }}</span>
        <NuxtLink v-else :to="breadcrumb.path">{{ breadcrumb.name }}</NuxtLink>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.breadcrumbs {
  @apply print:hidden;
}

.breadcrumbs ol {
  @apply flex flex-wrap items-center gap-x-2 m-0 p-0 list-none;
}

.breadcrumbs li {
  @apply flex items-center gap-x-2 m-0;
}

.breadcrumbs li + li::before {
  @apply inline-block size-2 border-t-2 border-r-2 border-current rotate-45;
  content: '';
}

.breadcrumbs a,
.breadcrumbs [aria-current='page'] {
  @apply inline-flex items-center min-h-11;
}

.breadcrumbs a {
  @apply min-w-11;
}
</style>
