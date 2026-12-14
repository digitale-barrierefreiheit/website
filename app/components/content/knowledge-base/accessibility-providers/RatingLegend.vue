<script setup lang="ts">
/**
 * Legend of the comparison of providers that explains the colors and symbols of the ratings.
 */
import { useId } from 'vue'
import RatingSymbol from './RatingSymbol.vue'

/**
 * ID of the lead-in that names the list of ratings.
 */
const leadInId = useId()
</script>

<template>
  <div class="rating-legend">
    <p :id="leadInId">Bewertung:</p>
    <ul :aria-labelledby="leadInId">
      <li class="positive"><RatingSymbol rating="positive" />positiv</li>
      <li class="limited"><RatingSymbol rating="limited" />eingeschr&auml;nkt</li>
      <li class="negative"><RatingSymbol rating="negative" />negativ</li>
    </ul>
  </div>
</template>

<style scoped>
@reference '../../../../assets/css/main.css';

.rating-legend {
  @apply flex flex-wrap items-center gap-x-4 gap-y-2 mb-5;
}

.rating-legend p {
  @apply m-0 font-bold;
}

.rating-legend ul {
  @apply flex flex-wrap gap-2 m-0 p-0 list-none;
}

.rating-legend li {
  @apply inline-flex items-center gap-2 m-0 py-1 px-3 border border-gray-900 dark:border-gray-400;
}

.rating-legend li.positive {
  @apply bg-green-100 dark:bg-green-950;
}

.rating-legend li.limited {
  @apply bg-yellow-100 dark:bg-yellow-950;
}

.rating-legend li.negative {
  @apply bg-red-100 dark:bg-red-950;
}
</style>
