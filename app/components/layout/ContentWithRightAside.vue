<script lang="ts" setup>
/**
 * Section of the page content with asides, e.g. images or key figures, which wide screens show to
 * the right of the rest of the content and narrow screens below it.
 */
import Content from './Content.vue'

import { useSlots, computed } from 'vue'
import _ from 'lodash'

defineSlots<{
  /** Content of the section, whose `<aside>` elements are shown as asides. */
  default?(): unknown
  /** Further content of the section, whose `<aside>` elements are shown as asides. */
  content?(): unknown
  /** Asides of the section. */
  aside?(): unknown
}>()

/**
 * Children of the section, split into the asides and the rest of the content.
 */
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
  <Content class="content-with-right-aside">
    <div class="content">
      <template v-for="child in slots.default" :key="child.key">
        <component :is="child" />
      </template>
    </div>
    <template v-for="child in slots.aside" :key="child.key">
      <component :is="child" />
    </template>
  </Content>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.content-with-right-aside {
  @apply flex flex-col md:flex-row gap-10;
}
</style>
