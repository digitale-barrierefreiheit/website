<script setup lang="ts">
/**
 * Card in a {@link CardList}: a heading and a short text on a surface of its own, optionally with a
 * decorative symbol in front of the heading. Surfaces that set an accent color give the card an
 * edge in it at the top. The heading has the size of a third-level heading at every level, so that
 * it fits into the card.
 */
import { computed } from 'vue'

/** Properties of the card, which the inline style of its heading reads. */
const props = defineProps<{
  /** Level of the heading of the card: one level below the heading above the list. */
  headingLevel: 2 | 3 | 4
  /** URL of an SVG image whose shape the card shows in front of the heading, or none. */
  symbol?: string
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
  <li class="card">
    <component
      :is="`h${headingLevel}`"
      class="card-title"
      :class="{ 'with-symbol': symbol }"
      :style="symbolStyle"
    >
      <slot name="title" />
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
  @apply border-t-4 border-(--color-card-accent);
  @apply print:block print:p-0 print:mt-6 print:border-0 print:bg-transparent print:text-inherit;
  --color-link: var(--color-white);
  --color-link-hover: var(--color-white);

  @variant print {
    --color-link: currentColor;
    --color-link-hover: currentColor;
  }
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

.card-text :deep(p) {
  @apply m-0;
}

.card-text :deep(p + p) {
  @apply mt-4;
}
</style>
