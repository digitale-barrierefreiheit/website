<script lang="ts" setup>
import { useSlots, computed } from 'vue'
import _ from 'lodash'

const slots = computed(() => {
  const originalSlots = useSlots()
  const groupedDefaultSlots = _.groupBy(
    _.concat(originalSlots.main?.() || [], originalSlots.default?.() || []),
    (slot) => {
      const type = slot.type as { name?: string } | undefined
      const typeName = type?.name || 'Main'
      return typeName === 'Header'
        ? 'header'
        : typeName === 'Main'
          ? 'default'
          : typeName === 'Footer'
            ? 'footer'
            : 'default'
    },
  )
  return {
    header: _.concat(originalSlots.header?.() || [], groupedDefaultSlots['header'] || []),
    default: groupedDefaultSlots['default'] || [],
    footer: _.concat(originalSlots.footer?.() || [], groupedDefaultSlots['footer'] || []),
  }
})
</script>

<template>
  <a href="#main" class="skip-link">Zum Inhalt springen</a>
  <template v-for="child in slots.header" :key="child.key">
    <component :is="child" />
  </template>
  <template v-for="(child, index) in slots.default" :key="child.key">
    <component :is="child" :id="index === 0 ? 'main' : null" />
  </template>
  <template v-for="child in slots.footer" :key="child.key">
    <component :is="child" />
  </template>
</template>

<style scoped>
@reference "../../assets/main.css";

a.skip-link {
  /**@apply block absolute -left-100 -top-100 h-0 w-0 overflow-hidden;*/
  @apply sr-only;
  @apply focus:not-sr-only focus:fixed focus:top-0 focus:left-0 focus:size-full focus:flex focus:items-center focus:justify-center focus:bg-white/70 focus:text-black focus:text-center focus:no-underline focus:font-bold focus:text-4xl sm:focus:text-5xl md:focus:text-6xl lg:focus:text-7xl xl:focus:text-8xl 2xl:focus:text-9xl focus:z-999;
  @apply dark:focus:bg-black/70 dark:focus:text-white;
}
</style>
