<script setup lang="ts">
/**
 * Band in the blue of the association across the whole width of the screen, which highlights its
 * content. Text and links in it are white, calls to action stand out in white or, in dark mode,
 * in light blue, and cards in a lighter blue.
 */
defineSlots<{
  /** Content of the band. */
  default(): unknown
}>()
</script>

<template>
  <div class="blue-bar">
    <slot></slot>
  </div>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.blue-bar {
  @apply bg-brand-navy text-white;
  @apply dark:bg-brand-navy-dark;
  @apply print:bg-transparent print:text-black;
  --color-link: var(--color-white);
  --color-link-hover: var(--color-white);
  --color-call-to-action-background: var(--color-white);
  --color-call-to-action-text: var(--color-brand-navy);
  --color-card-background: var(--color-brand-blue-dark);

  @variant dark {
    --color-call-to-action-background: var(--color-brand-blue-light);
    --color-call-to-action-text: var(--color-brand-anthracite-dark);
  }

  @variant print {
    --color-link: currentColor;
    --color-link-hover: currentColor;
  }
}
</style>
