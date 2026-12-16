<script setup lang="ts">
/**
 * List of links that stand on their own rather than in a sentence, e.g. links to documents of other
 * providers. Every link is a target of at least 44 × 44 CSS pixels, as WCAG success criterion 2.5.5
 * Target Size (Enhanced) asks, and keeps its text in one box when it wraps, so that its focus
 * indicator encloses the whole link.
 */
defineSlots<{
  /** Items of the list, each a `li` element with one link. */
  default(): unknown
}>()
</script>

<template>
  <ul class="link-list">
    <slot />
  </ul>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.link-list :deep(a) {
  @apply inline-flex items-center min-h-11;
}
</style>
