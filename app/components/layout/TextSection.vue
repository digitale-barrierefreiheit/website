<script setup lang="ts">
/**
 * Section of the page content with running text, whose lines stay short enough to read
 * comfortably.
 */
import Content from './Content.vue'

defineSlots<{
  /** Paragraphs and other running text of the section. */
  default(): unknown
}>()
</script>

<template>
  <Content class="text-section">
    <div class="text-section-body">
      <slot />
    </div>
  </Content>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.text-section {
  @apply py-section;
  @apply print:py-0;
}

.text-section-body {
  @apply max-w-prose;
}
</style>
