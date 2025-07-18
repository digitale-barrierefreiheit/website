<script lang="ts" setup>
import { useSlots, computed } from 'vue'
import _ from 'lodash'

const slots = computed(() => {
  const originalSlots = useSlots()
  const groupedDefaultSlots = _.groupBy(
    _.concat(originalSlots.content?.() || [], originalSlots.default?.() || []),
    (slot) => {
      const type =
        typeof slot.type === 'string'
          ? { name: slot.type.toLowerCase() }
          : (slot.type as { name?: string } | undefined)
      const typeName = type?.name || 'Content'
      return typeName === 'aside' ? 'aside' : 'default'
    },
  )
  return {
    default: groupedDefaultSlots['default'] || [],
    aside: _.concat(originalSlots.aside?.() || [], groupedDefaultSlots['aside'] || []),
  }
})
</script>

<template>
  <section class="content-with-right-aside">
    <div class="content">
      <template v-for="child in slots.default" :key="child.key">
        <component :is="child" />
      </template>
    </div>
    <template v-for="child in slots.aside" :key="child.key">
      <component :is="child" />
    </template>
  </section>
</template>

<style scoped>
@reference "../../assets/main.css";

.content-with-right-aside {
  @apply screen-centered px-9 flex gap-10;
}
</style>
