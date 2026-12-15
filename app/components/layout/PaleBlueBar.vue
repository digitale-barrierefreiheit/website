<script setup lang="ts">
/**
 * Band in a pale tint of the blue of the association across the whole width of the screen, which
 * sets a section apart from its neighbors on white. Links in it are navy, so that they keep a
 * contrast of 7:1 with the tint. In dark mode the band is anthracite.
 */
defineSlots<{
  /** Content of the band. */
  default(): unknown
}>()
</script>

<template>
  <div class="pale-blue-bar">
    <slot />
  </div>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.pale-blue-bar {
  @apply flow-root bg-brand-blue-pale;
  @apply dark:bg-brand-anthracite;
  @apply print:bg-transparent;
  --color-link: var(--color-brand-navy);
  --color-link-hover: var(--color-brand-navy-dark);

  @variant dark {
    --color-link: var(--color-brand-blue-light);
    --color-link-hover: var(--color-white);
  }

  @variant print {
    --color-link: currentColor;
    --color-link-hover: currentColor;
  }
}
</style>
