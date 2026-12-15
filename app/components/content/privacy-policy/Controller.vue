<script setup lang="ts">
/**
 * Controller of the processing of personal data, with its contact details and the way to the
 * legal notice.
 */
import { NuxtLink } from '#components'
</script>

<template>
  <section>
    <h2>Verantwortlicher</h2>
    <p>
      Digitale Barrierefreiheit e.V., Postfach 4104, 90021 N&uuml;rnberg, E-Mail:
      <a href="mailto:verein@digitale-barrierefreiheit.org">verein@digitale-barrierefreiheit.org</a>
    </p>
    <p>Weitere Angaben findest du im <NuxtLink to="/legal-notice">Impressum</NuxtLink>.</p>
  </section>
</template>
