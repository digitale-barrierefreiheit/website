<script setup lang="ts">
/**
 * Card in a {@link CardList}: a heading and a short text on a surface of its own, optionally with a
 * decorative symbol in front of the heading or a decorative image above it. A card that teases a
 * page links to it with its heading and leads there wherever it is clicked. The heading has the
 * size of a third-level heading at every level, so that it fits into the card.
 */
import { computed } from 'vue'
import { NuxtLink } from '#components'

/** Properties of the card, which the inline style of its heading reads. */
const props = defineProps<{
  /** Level of the heading of the card: one level below the heading above the list. */
  headingLevel: 2 | 3 | 4
  /** Path of the page that the card teases, or none. */
  to?: string
  /** URL of an SVG image whose shape the card shows in front of the heading, or none. */
  symbol?: string
  /** Decorative image above the heading, or none. */
  image?: {
    /** URL of the image. */
    src: string
    /** Width of the image in pixels, which reserves its space while it loads. */
    width: number
    /** Height of the image in pixels, which reserves its space while it loads. */
    height: number
  }
}>()

defineSlots<{
  /** Text of the heading. */
  title(): unknown
  /** Text of the card, e.g. a paragraph. */
  default(): unknown
}>()

/**
 * Inline style of the heading that hands the symbol to the styles of the card, or none without a
 * symbol. The URL is quoted, because inlined images contain characters that unquoted URLs forbid.
 */
const symbolStyle = computed(() =>
  props.symbol ? { '--card-symbol': `url(${JSON.stringify(props.symbol)})` } : undefined,
)
</script>

<template>
  <li class="card" :class="{ teaser: to }">
    <img
      v-if="image"
      class="card-image"
      :src="image.src"
      alt=""
      :width="image.width"
      :height="image.height"
      loading="lazy"
      decoding="async"
    />
    <component
      :is="`h${headingLevel}`"
      class="card-title"
      :class="{ 'with-symbol': symbol }"
      :style="symbolStyle"
    >
      <NuxtLink v-if="to" :to="to"><slot name="title" /></NuxtLink>
      <slot v-else name="title" />
    </component>
    <div class="card-text">
      <slot />
    </div>
  </li>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.card {
  @apply relative flex flex-col gap-4 m-0 p-card bg-(--color-card-background) text-white;
  @apply print:block print:p-0 print:mt-6 print:bg-transparent print:text-inherit;
  --color-link: var(--color-white);
  --color-link-hover: var(--color-white);

  @variant print {
    --color-link: currentColor;
    --color-link-hover: currentColor;
  }
}

.card-image {
  @apply block -mx-card -mt-card mb-2 w-[calc(100%+2*var(--spacing-card))] max-w-none h-auto;
  @apply aspect-3/2 object-cover;
  @apply print:hidden;
}

.card-title {
  @apply m-0 text-xl sm:text-2xl leading-snug;
}

.card-title.with-symbol::before {
  @apply block size-7 mb-4 bg-current mask-contain mask-no-repeat mask-top-left;
  @apply forced-color-adjust-none;
  @apply print:hidden;
  content: '';
  mask-image: var(--card-symbol);
}

.card.teaser .card-title a::after {
  @apply absolute inset-0;
  content: '';
}

.card.teaser:hover .card-title a {
  @apply decoration-2;
}

.card-text :deep(p) {
  @apply m-0;
}

.card-text :deep(p + p) {
  @apply mt-4;
}
</style>
