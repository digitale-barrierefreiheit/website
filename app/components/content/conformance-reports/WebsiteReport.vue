<script setup lang="ts">
/**
 * Entry of the register for the website of the association, which leads to its own conformance
 * report.
 */
import { NuxtLink } from '#components'
</script>

<template>
  <section>
    <h2>Unsere Website</h2>
    <p>
      F&uuml;r unsere Website haben wir den
      <NuxtLink to="/accessibility-statement/conformance-reports/website"
        >Konformit&auml;tsbericht der Website</NuxtLink
      >
      nach der Vorlage VPAT&reg; 2.5Rev EU selbst erstellt.
    </p>
  </section>
</template>
