<script setup lang="ts">
/**
 * Table that is wider than a narrow screen. It scrolls sideways in a region of its own, which the
 * heading of the table names and which keyboard users can reach to scroll it, so that the page
 * itself never scrolls sideways, as WCAG success criterion 1.4.10 Reflow allows for tables. Where
 * the table does not fit, a hint above it explains how to see all its columns. On paper the table
 * takes the width of the page.
 */
defineProps<{
  /** ID of the heading that names the table and the region around it. */
  labelledBy: string
  /** Hint on how to see all columns, shown only where the table is wider than its space. */
  scrollHint: string
}>()

defineSlots<{
  /** The table, which is at least 38rem wide on screens. */
  default(): unknown
}>()
</script>

<template>
  <div class="scrollable-table">
    <p class="scroll-hint">{{ scrollHint }}</p>
    <div class="table-scroll" role="region" tabindex="0" :aria-labelledby="labelledBy">
      <slot />
    </div>
  </div>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.scrollable-table {
  container-type: inline-size;
}

.scroll-hint {
  @apply hidden;
}

@container (width < 38rem) {
  .scroll-hint {
    @apply block;
  }
}

.table-scroll {
  @apply overflow-x-auto;
  @apply print:overflow-visible;
}

.table-scroll :deep(table) {
  @apply w-full min-w-[38rem];
  @apply print:min-w-0;
}
</style>
