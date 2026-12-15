<script setup lang="ts">
/**
 * Link that stands out as the call to action of its section, e.g. to the membership application.
 * It looks like a button, but leads somewhere like every link, and an arrow points the way. Its
 * colors follow the surface it stands on: where the surface sets a highlight and a glow, a gentle
 * gradient lights it from above and a halo makes it shine. Under the pointer it lights up and its
 * arrow moves forward, unless the user prefers reduced motion. Print leaves it out, because paper
 * cannot follow it.
 */
defineProps<{
  /** Target of the link. */
  href: string
}>()

defineSlots<{
  /** Text of the link, which says where it leads. */
  default(): unknown
}>()
</script>

<template>
  <a class="call-to-action-link" :href="href"><slot /></a>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.call-to-action-link {
  @apply relative inline-flex flex-wrap items-center justify-center gap-x-2 min-h-11 py-4 pr-12 pl-8;
  @apply border-2 border-transparent bg-origin-border text-lg text-center font-bold no-underline;
  @apply transition-[background-color,filter] duration-200 ease-out;
  @apply hover:underline;
  @apply print:hidden;
  background-color: var(--color-call-to-action-background);
  background-image: linear-gradient(to bottom, var(--color-call-to-action-highlight), transparent);
  color: var(--color-call-to-action-text);
  filter: drop-shadow(
    0 0 0.75rem color-mix(in oklab, var(--color-call-to-action-glow) 40%, transparent)
  );

  &:hover {
    background-color: color-mix(
      in oklab,
      var(--color-call-to-action-background),
      var(--color-call-to-action-highlight)
    );
    color: var(--color-call-to-action-text);
    filter: drop-shadow(
      0 0 1.25rem color-mix(in oklab, var(--color-call-to-action-glow) 70%, transparent)
    );
  }

  &::after {
    @apply absolute top-1/2 right-6 size-[0.6em] border-t-[0.15em] border-r-[0.15em] border-current;
    @apply -translate-y-1/2 rotate-45;
    @apply motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out;
    content: '';
  }

  &:hover::after {
    @apply motion-safe:translate-x-1;
  }
}
</style>
