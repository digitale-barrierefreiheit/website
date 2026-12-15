<script setup lang="ts">
/**
 * Navigation in the footer of every page to the legal information and the service pages of the
 * website: the provider identification and the privacy policy, which the law requires to be
 * available from every page, the accessibility statement with its feedback mechanism and the
 * sitemap. Print leaves it out.
 */
import { NuxtLink } from '#components'
</script>

<template>
  <nav class="legal-navigation" aria-label="Service und Rechtliches">
    <ul>
      <li><NuxtLink to="/legal-notice">Impressum</NuxtLink></li>
      <li><NuxtLink to="/privacy-policy">Datenschutzerkl&auml;rung</NuxtLink></li>
      <li>
        <NuxtLink to="/accessibility-statement">Erkl&auml;rung zur Barrierefreiheit</NuxtLink>
      </li>
      <li><NuxtLink to="/accessibility-statement#feedback">Barriere melden</NuxtLink></li>
      <li><NuxtLink to="/sitemap">Seiten&uuml;bersicht</NuxtLink></li>
    </ul>
  </nav>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.legal-navigation {
  @apply print:hidden;
}

.legal-navigation ul {
  @apply flex flex-wrap gap-x-8 m-0 p-0 list-none;
}

.legal-navigation a {
  @apply inline-flex items-center min-h-11;
}
</style>
