<script setup lang="ts">
/**
 * Band in the blue of the association across the whole width of the screen, which highlights its
 * content. A soft blue light falls in from one corner and a faint yellow shimmer from the other,
 * both dark enough to keep white text at 7:1. Text and links in it are white, calls to action
 * glow in light blue, and cards stand out in a lighter blue with a yellow edge.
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
  background-image:
    radial-gradient(ellipse 70% 90% at 0% 0%, rgb(29 113 184 / 0.4), transparent 70%),
    radial-gradient(ellipse 50% 70% at 100% 100%, rgb(252 234 16 / 0.08), transparent 70%);
  --color-link: var(--color-white);
  --color-link-hover: var(--color-white);
  --color-call-to-action-background: var(--color-brand-blue-light);
  --color-call-to-action-highlight: color-mix(
    in oklab,
    var(--color-brand-blue-light),
    var(--color-white) 45%
  );
  --color-call-to-action-glow: var(--color-brand-blue-light);
  --color-call-to-action-text: var(--color-brand-anthracite-dark);
  --color-card-background: var(--color-brand-blue-dark);
  --color-card-accent: var(--color-brand-yellow);

  @variant print {
    background-image: none;
    --color-link: currentColor;
    --color-link-hover: currentColor;
  }
}
</style>
