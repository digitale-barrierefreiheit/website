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
  <template v-for="child in slots.header" :key="child.key">
    <component :is="child" />
  </template>
  <template v-for="child in slots.default" :key="child.key">
    <component :is="child" />
  </template>
  <template v-for="child in slots.footer" :key="child.key">
    <component :is="child" />
  </template>
</template>
