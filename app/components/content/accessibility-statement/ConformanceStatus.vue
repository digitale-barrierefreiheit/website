<script setup lang="ts">
/**
 * Status of conformance of the website with the requirements, the way to the conformance report
 * that rates every criterion, and the notice on the handwritten signatures of the membership
 * application.
 */
import { NuxtLink } from '#components'
</script>

<template>
  <section>
    <h2>Stand der Vereinbarkeit</h2>
    <p>
      Unsere Website ist mit den Stufen A und AA der
      <span lang="en">Web Content Accessibility Guidelines</span> (<abbr
        title="Web Content Accessibility Guidelines"
        lang="en"
        >WCAG</abbr
      >) 2.2 und mit der europ&auml;ischen Norm EN 301 549 vollst&auml;ndig vereinbar. Jedes
      einzelne Kriterium bewertet der
      <NuxtLink to="/accessibility-statement/conformance-reports/website"
        >Konformit&auml;tsbericht der Website</NuxtLink
      >.
    </p>
    <p>
      Unser Mitgliedsantrag als PDF verlangt aus Gr&uuml;nden der Rechtssicherheit noch
      Unterschriften von Hand.
    </p>
  </section>
</template>
