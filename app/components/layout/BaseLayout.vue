<script setup lang="ts">
/**
 * Frame of every page: a skip link to the main content, which appears when it has the focus,
 * followed by the header, the main content and the footer.
 */
defineSlots<{
  /** Header of the page. */
  header(): unknown
  /** Main content of the page. */
  main?(): unknown
  /** Main content of the page, if the slot `main` is not used. */
  default?(): unknown
  /** Footer of the page. */
  footer(): unknown
}>()
</script>

<template>
  <a href="#main" class="skip-link">Zum Inhalt springen</a>
  <slot name="header" />
  <div class="main-container" id="main">
    <slot name="main">
      <slot />
    </slot>
  </div>
  <slot name="footer" />
</template>

<style scoped>
@reference "../../assets/css/main.css";

a.skip-link {
  @apply sr-only;
  @apply focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:size-full focus:flex focus:items-center focus:justify-center focus:bg-white/70 focus:text-black focus:text-center focus:no-underline focus:font-bold focus:text-4xl sm:focus:text-5xl md:focus:text-6xl lg:focus:text-7xl xl:focus:text-8xl 2xl:focus:text-9xl focus:z-999;
  @apply dark:focus:bg-black/70 dark:focus:text-white;
}
</style>
