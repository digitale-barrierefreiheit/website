<script setup lang="ts">
/**
 * Link that stands out as the call to action of its section, e.g. to the membership application.
 * It looks like a button, but leads somewhere like every link. Its colors follow the surface it
 * stands on. Print leaves it out, because paper cannot follow it.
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
  @apply inline-flex flex-wrap items-center justify-center gap-x-2 min-h-11 px-6 py-3;
  @apply border-2 border-transparent text-lg text-center font-bold no-underline;
  @apply hover:underline;
  @apply print:hidden;
  background-color: var(--color-call-to-action-background);
  color: var(--color-call-to-action-text);

  &:hover {
    color: var(--color-call-to-action-text);
  }
}
</style>
