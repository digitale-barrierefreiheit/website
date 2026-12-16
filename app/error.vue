<script setup lang="ts">
/**
 * Error page, which Nuxt shows instead of a page that does not exist or cannot be shown: its
 * message in German in the layout of the website, whose navigation helps visitors find their way
 * on. Its title names the error, and search engines do not index it.
 */
import { NuxtLayout } from '#components'
import { useHead } from '#imports'
import type { NuxtError } from '#app'
import ErrorMessage from '~/components/content/error/ErrorMessage.vue'
import { nameError } from '~/error-names'
import { SITE_NAME } from '~/site'

const props = defineProps<{
  /** The error that keeps the page from being shown. */
  error: NuxtError
}>()

/**
 * HTTP status code of the error; an error without one is an error of the server.
 */
const status = props.error.status ?? 500

useHead({
  title: `${nameError(status)} – ${SITE_NAME}`,
  meta: [{ name: 'robots', content: 'noindex' }],
})
</script>

<template>
  <NuxtLayout>
    <ErrorMessage :status="status" />
  </NuxtLayout>
</template>
