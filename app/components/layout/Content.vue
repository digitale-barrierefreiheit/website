<script setup lang="ts">
/**
 * Section of the page content, centered on wide screens and kept off the edges of the screen by
 * the gutter of the layout grid. On paper it starts at the left edge of the page, like all content.
 */
defineSlots<{
  /** Content of the section. */
  default(): unknown
}>()
</script>

<template>
  <section class="content">
    <slot></slot>
  </section>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.content {
  @apply screen-centered px-gutter;
  @apply print:px-0;
}
</style>
