<script setup lang="ts">
/**
 * Header at the top of a page below the home page, on a band in the blue of the association: the
 * breadcrumb navigation, the main heading of the page, an optional lead and an optional decorative
 * image, which wide screens show beside the text and narrow screens below it.
 */
import BlueBar from './BlueBar.vue'
import Breadcrumbs from './Breadcrumbs.vue'

defineProps<{
  /** Decorative image of the page, or none. */
  image?: {
    /** URL of the image. */
    src: string
    /** Width of the image in pixels, which reserves its space while it loads. */
    width: number
    /** Height of the image in pixels, which reserves its space while it loads. */
    height: number
  }
}>()

defineSlots<{
  /** Text of the main heading of the page. */
  title(): unknown
  /** Lead of the page: one or a few paragraphs that summarize it. */
  default?(): unknown
}>()
</script>

<template>
  <header class="page-header">
    <BlueBar>
      <div class="page-header-content">
        <Breadcrumbs class="page-header-breadcrumbs" />
        <div class="page-header-text">
          <h1><slot name="title" /></h1>
          <div v-if="$slots.default" class="lead"><slot /></div>
        </div>
        <img
          v-if="image"
          class="page-header-image"
          :src="image.src"
          alt=""
          :width="image.width"
          :height="image.height"
          decoding="async"
        />
      </div>
    </BlueBar>
  </header>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.page-header-content {
  @apply screen-centered grid grid-cols-1 gap-x-12 gap-y-6 px-gutter pt-4 pb-section;
  @apply md:grid-cols-[3fr_2fr] md:items-center;
  @apply print:block print:p-0;
}

.page-header-breadcrumbs {
  @apply md:col-span-2;
}

.page-header-text h1 {
  @apply m-0;
}

.page-header .lead {
  @apply mt-6 text-lg sm:text-xl;
}

.page-header .lead :deep(p) {
  @apply my-0;
}

.page-header .lead :deep(p + p) {
  @apply mt-4;
}

.page-header-image {
  @apply block w-full h-auto;
  @apply print:hidden;
}
</style>
