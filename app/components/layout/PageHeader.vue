<script setup lang="ts">
/**
 * Header at the top of a page below the home page: an optional decorative key image across the
 * whole width of the screen, the breadcrumb navigation and the main heading of the page. Below a
 * line in the colors of the logo follow an optional lead and an optional introduction in the
 * right-hand column, as in the other editorial sections of the website.
 */
import Breadcrumbs from './Breadcrumbs.vue'

defineProps<{
  /** Decorative key image of the page, or none. */
  image?: {
    /** URL of the image. */
    src: string
    /** Width of the image in pixels, which reserves its space while it loads. */
    width: number
    /** Height of the image in pixels, which reserves its space while it loads. */
    height: number
    /**
     * Point of the image that stays in view where the screen crops it, as a CSS `object-position`,
     * e.g. `70% 20%` for a face at the top right; the center if none.
     */
    focus?: string
  }
}>()

defineSlots<{
  /** Text of the main heading of the page. */
  title(): unknown
  /** Lead of the page: one or a few sentences that summarize it. */
  default?(): unknown
  /** Paragraphs that introduce the topic of the page after the lead. */
  introduction?(): unknown
}>()
</script>

<template>
  <header class="page-header">
    <img
      v-if="image"
      class="page-header-image"
      :src="image.src"
      alt=""
      :width="image.width"
      :height="image.height"
      :style="image.focus ? { objectPosition: image.focus } : undefined"
      fetchpriority="high"
      decoding="async"
    />
    <div class="page-header-content">
      <Breadcrumbs />
      <h1><slot name="title" /></h1>
      <div v-if="$slots.default || $slots.introduction" class="page-header-text">
        <div v-if="$slots.default" class="lead"><slot /></div>
        <div v-if="$slots.introduction" class="introduction"><slot name="introduction" /></div>
      </div>
    </div>
  </header>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.page-header-image {
  @apply block w-full h-auto aspect-2/1 sm:aspect-5/2 object-cover;
  @apply lg:aspect-auto lg:h-[clamp(26rem,25vw,36rem)];
  @apply bg-brand-navy-dark;
  @apply print:hidden;
}

.page-header-content {
  @apply screen-centered px-gutter pt-4 pb-section;
  @apply print:p-0;
}

.page-header-content:not(:has(.page-header-text)) {
  @apply pb-0;
}

.page-header h1 {
  @apply mt-2 mb-0 md:w-3/4 lg:w-2/3 xl:w-7/12;
}

.page-header-text {
  @apply mt-10 pt-10 border-t-2 border-brand-gradient;
  @apply print:mt-6 print:pt-0 print:border-0;
}

.page-header .lead,
.page-header .introduction {
  @apply ml-auto md:w-3/4 lg:w-5/9 xl:w-1/2;
  @apply print:w-auto;
}

.page-header .lead {
  @apply text-lg sm:text-xl font-bold;
}

.page-header .introduction {
  @apply mt-6;
}

.page-header-text :deep(p) {
  @apply my-0;
}

.page-header-text :deep(p + p) {
  @apply mt-4;
}
</style>
