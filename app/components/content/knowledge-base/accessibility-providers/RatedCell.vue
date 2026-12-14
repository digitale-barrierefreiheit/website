<script setup lang="ts">
/**
 * Cell of the comparison of providers with the answer of a provider to a criterion and its rating.
 * The cell shows the rating by its background color and by a symbol, and names it in a text for
 * screen readers, so that the rating does not depend on colors.
 */
import RatingSymbol from './RatingSymbol.vue'

defineProps<{
  /** Rating of the answer, or `unknown` for an answer that is not known and therefore not rated. */
  rating: 'positive' | 'limited' | 'negative' | 'unknown'
}>()

defineSlots<{
  /** The answer of the provider. */
  default(): unknown
}>()

/**
 * Names of the ratings, which screen readers read after the answer.
 */
const RATING_NAMES = {
  positive: 'positiv',
  limited: 'eingeschränkt',
  negative: 'negativ',
} as const
</script>

<template>
  <td class="rated-cell" :class="rating">
    <div class="answer-with-rating">
      <div class="answer"><slot /></div>
      <template v-if="rating !== 'unknown'">
        <RatingSymbol :rating="rating" />
        <span class="rating-name">Bewertung: {{ RATING_NAMES[rating] }}</span>
      </template>
    </div>
  </td>
</template>

<style scoped>
@reference '../../../../assets/css/main.css';

.rated-cell.positive {
  @apply bg-green-100 dark:bg-green-950;
}

.rated-cell.limited {
  @apply bg-yellow-100 dark:bg-yellow-950;
}

.rated-cell.negative {
  @apply bg-red-100 dark:bg-red-950;
}

.rated-cell.unknown {
  @apply bg-gray-100 dark:bg-gray-800;
}

.answer-with-rating {
  @apply relative grid grid-cols-[1fr_auto] items-start gap-3;
}

.rating-name {
  @apply sr-only;
}
</style>
