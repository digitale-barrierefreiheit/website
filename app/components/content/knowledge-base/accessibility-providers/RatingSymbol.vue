<script setup lang="ts">
/**
 * Symbol of the rating of an answer in the comparison of providers, which shows the rating also
 * without colors: a check mark for a positive, a half-filled circle for a limited and a cross for a
 * negative rating. The symbol is decorative, because a text next to it names the rating. Its size
 * and strokes are attributes, so that it keeps its shape without styles.
 */
defineProps<{
  /** Rating that the symbol shows. */
  rating: 'positive' | 'limited' | 'negative'
}>()
</script>

<template>
  <svg
    class="rating-symbol"
    viewBox="0 0 24 24"
    width="24"
    height="24"
    fill="none"
    stroke="currentColor"
    stroke-width="3"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path v-if="rating === 'positive'" d="M4.5 12.5l5 5 10-10" />
    <template v-else-if="rating === 'limited'">
      <circle cx="12" cy="12" r="8" />
      <path d="M12 4a8 8 0 0 0 0 16z" fill="currentColor" stroke="none" />
    </template>
    <path v-else d="M6 6l12 12M18 6 6 18" />
  </svg>
</template>

<style scoped>
@reference '../../../../assets/css/main.css';

.rating-symbol {
  @apply inline-block size-6 shrink-0;
}
</style>
