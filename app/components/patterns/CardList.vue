<script setup lang="ts">
/**
 * List of cards, e.g. the pillars of the vision of the association or the steps of a process. It
 * arranges two to six cards in as many columns as the screen allows, so that the cards of a row are
 * equally wide and no card stands alone in a row. Ordered lists number their cards. Joined cards
 * form one band, in which they alternate between two shades of blue.
 */
defineProps<{
  /** Whether the order of the cards matters, as for the steps of a process. */
  ordered?: boolean
  /** Whether the cards join into one band of alternating shades instead of standing apart. */
  joined?: boolean
}>()

defineSlots<{
  /** The cards of the list. */
  default(): unknown
}>()
</script>

<template>
  <component :is="ordered ? 'ol' : 'ul'" class="card-list" :class="{ numbered: ordered, joined }">
    <slot />
  </component>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.card-list {
  @apply grid gap-5 m-0 p-0 list-none;
  @apply print:block;
}

.card-list:has(> :nth-child(2):last-child) {
  @apply sm:grid-cols-2;
}

.card-list:has(> :nth-child(3):last-child),
.card-list:has(> :nth-child(5):last-child) {
  @apply lg:grid-cols-3;
}

.card-list:has(> :nth-child(4):last-child) {
  @apply sm:grid-cols-2 xl:grid-cols-4;
}

.card-list:has(> :nth-child(6):last-child) {
  @apply md:grid-cols-2 xl:grid-cols-3;
}

.card-list.joined {
  @apply gap-px;
}

.card-list.joined > :deep(li:nth-child(odd)) {
  --color-card-background: var(--color-brand-blue-dark);

  @variant dark {
    --color-card-background: var(--color-brand-navy);
  }
}

.card-list.joined > :deep(li:nth-child(even)) {
  --color-card-background: var(--color-brand-navy);

  @variant dark {
    --color-card-background: var(--color-brand-navy-dark);
  }
}

.card-list.numbered {
  counter-reset: card;
}

.card-list.numbered > :deep(li) {
  counter-increment: card;
}

.card-list.numbered > :deep(li)::before {
  @apply block font-mono text-base;
  @apply print:inline print:mr-2;
  content: counter(card, decimal-leading-zero);
  content: counter(card, decimal-leading-zero) / '';
}
</style>
