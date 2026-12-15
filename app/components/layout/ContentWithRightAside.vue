<script lang="ts" setup>
/**
 * Section of the page content with additions to its text, e.g. images or key figures, which wide
 * screens show to the right of the text and narrow screens below it. The additions are part of the
 * section and not a landmark of their own.
 */
import Content from './Content.vue'

defineSlots<{
  /** Text of the section. */
  default(): unknown
  /** Additions to the text, shown to the right of it on wide screens. */
  aside(): unknown
}>()
</script>

<template>
  <Content class="content-with-right-aside">
    <div class="content">
      <slot />
    </div>
    <slot name="aside" />
  </Content>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.content-with-right-aside {
  @apply flex flex-col md:flex-row gap-10;
}
</style>
