<script setup lang="ts">
/**
 * Status of conformance of the website with the requirements, with the way to the conformance
 * report that rates every criterion.
 */
import { NuxtLink } from '#components'
</script>

<template>
  <section>
    <h2>Wie barrierefrei unsere Website ist</h2>
    <p>
      Unsere Website ist mit den Stufen A und AA der WCAG 2.2 und mit der EN 301 549 teilweise
      vereinbar. Die Webseiten selbst erf&uuml;llen nach unserer Pr&uuml;fung alle Kriterien der
      Stufen A und AA. Unser Mitgliedsantrag als PDF hat aber noch Barrieren.
    </p>
    <p>
      Wie gut die Website jedes einzelne Kriterium erf&uuml;llt, steht im
      <NuxtLink to="/accessibility-statement/conformance-reports/website"
        >Konformit&auml;tsbericht der Website</NuxtLink
      >.
    </p>
  </section>
</template>
