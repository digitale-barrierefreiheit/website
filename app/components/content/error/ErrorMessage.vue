<script setup lang="ts">
/**
 * Message of the error page: a main heading that names the error, a short explanation in plain
 * words and links to the home page and the knowledge base, from where visitors find their way on.
 */
import { NuxtLink } from '#components'
import Content from '~/components/layout/Content.vue'
import { nameError, NOT_FOUND } from '~/error-names'

defineProps<{
  /** HTTP status code of the error, e.g. 404 for a page that does not exist. */
  status: number
}>()
</script>

<template>
  <Content class="error-message">
    <h1>{{ nameError(status) }}</h1>
    <p v-if="status === NOT_FOUND">
      Diese Seite gibt es nicht oder nicht mehr. Vielleicht hat sich ihre Adresse ge&auml;ndert.
    </p>
    <p v-else>
      Diese Seite kann gerade nicht angezeigt werden. Bitte versuche es sp&auml;ter noch einmal.
    </p>
    <p>Hier geht es weiter:</p>
    <ul>
      <li><NuxtLink to="/">Zur Startseite</NuxtLink></li>
      <li><NuxtLink to="/kb">Wissenswertes &uuml;ber digitale Barrierefreiheit</NuxtLink></li>
    </ul>
  </Content>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.error-message {
  @apply py-section;
  @apply print:p-0;
}

.error-message p {
  @apply max-w-reading;
}

.error-message li a {
  @apply inline-flex items-center min-h-11;
}
</style>
