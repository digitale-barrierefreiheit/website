<script setup lang="ts">
/**
 * Running text of a page, such as a legal text, made up of sections that start with a heading of
 * the second level. Its paragraphs and lists keep to the reading width, so that their lines hold at
 * most 80 characters, while tables may use the whole width of the content.
 */
import Content from './Content.vue'

defineSlots<{
  /** Sections of the text, each a `section` element that starts with a heading of the second level. */
  default(): unknown
}>()
</script>

<template>
  <Content class="running-text">
    <slot />
  </Content>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.running-text {
  @apply pb-section;
}

.running-text :deep(:is(p, ul, ol, dl)) {
  @apply max-w-reading;
}

.running-text :deep(section + section) {
  @apply mt-16;
}

.running-text :deep(h2) {
  @apply mb-6;
}

.running-text :deep(h3) {
  @apply mt-10 mb-4;
}
</style>
