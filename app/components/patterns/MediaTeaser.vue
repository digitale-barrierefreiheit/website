<script setup lang="ts">
/**
 * Teaser of a page in a row of its own: a large decorative image beside the heading and the text,
 * which wide screens show side by side and narrow screens one below the other. Its heading links to
 * the page, and the teaser leads there wherever it is clicked within its nearest positioned
 * ancestor, e.g. the list item around it. Under the pointer, its image zooms in slightly within its
 * frame, unless the user prefers reduced motion.
 */
import { NuxtLink } from '#components'

defineProps<{
  /** Level of the heading of the teaser. */
  headingLevel: 2 | 3
  /** Path of the page that the teaser leads to. */
  to: string
  /** Decorative image of the page. */
  image: {
    /** URL of the image. */
    src: string
    /** Width of the image in pixels, which reserves its space while it loads. */
    width: number
    /** Height of the image in pixels, which reserves its space while it loads. */
    height: number
  }
  /** Whether wide screens show the image after the text instead of before it. */
  imageAfterText?: boolean
}>()

defineSlots<{
  /** Text of the heading. */
  title(): unknown
  /** Text of the teaser, e.g. a paragraph. */
  default(): unknown
}>()
</script>

<template>
  <div class="media-teaser" :class="{ 'image-after-text': imageAfterText }">
    <div class="media-teaser-frame">
      <img
        class="media-teaser-image"
        :src="image.src"
        alt=""
        :width="image.width"
        :height="image.height"
        loading="lazy"
        decoding="async"
      />
    </div>
    <div class="media-teaser-text">
      <component :is="`h${headingLevel}`">
        <NuxtLink :to="to"><slot name="title" /></NuxtLink>
      </component>
      <slot />
    </div>
  </div>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.media-teaser {
  @apply screen-centered grid grid-cols-1 items-center gap-8 px-gutter py-section;
  @apply md:grid-cols-[2fr_3fr] md:gap-12;
  @apply print:block print:p-0 print:mt-8;
}

.media-teaser.image-after-text {
  @apply md:grid-cols-[3fr_2fr];
}

.media-teaser-frame {
  @apply overflow-hidden;
  @apply print:hidden;
}

.media-teaser.image-after-text .media-teaser-frame {
  @apply md:order-last;
}

.media-teaser-image {
  @apply block w-full h-auto aspect-3/2 object-cover;
  @apply motion-safe:transition-[scale] motion-safe:duration-500 motion-safe:ease-out;
}

.media-teaser:hover .media-teaser-image {
  @apply motion-safe:scale-104;
}

.media-teaser-text {
  @apply max-w-reading;
}

.media-teaser-text :is(h2, h3) {
  @apply mt-0 mb-5;
}

.media-teaser-text a {
  @apply inline-block;
}

.media-teaser-text a::after {
  @apply absolute inset-0;
  content: '';
}

.media-teaser:hover .media-teaser-text a {
  @apply decoration-2;
}

.media-teaser-text :deep(p) {
  @apply m-0 text-lg;
}
</style>
