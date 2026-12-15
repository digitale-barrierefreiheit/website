<script lang="ts" setup>
/**
 * Default layout of all pages: the header of the website, the page itself as the main content and
 * the footer of the website.
 */
import BaseLayout from '~/components/layout/BaseLayout.vue'
import Header from '~/components/layout/Header.vue'
import Footer from '~/components/layout/Footer.vue'
import Main from '~/components/layout/Main.vue'

defineSlots<{
  /** The current page. */
  default(): unknown
}>()
</script>

<template>
  <BaseLayout>
    <template #header>
      <Header />
    </template>
    <template #main>
      <Main>
        <slot />
      </Main>
    </template>
    <template #footer>
      <Footer />
    </template>
  </BaseLayout>
</template>
