<script setup lang="ts">
/**
 * Scope of the accessibility statement: the website it covers and the model it follows, and the
 * services of other providers it does not cover, with the way to their conformance reports.
 */
import { NuxtLink } from '#components'
</script>

<template>
  <section>
    <h2>Geltungsbereich</h2>
    <p>
      Diese Erkl&auml;rung gilt f&uuml;r unsere Website digitale-barrierefreiheit.org. Wir
      ver&ouml;ffentlichen sie freiwillig nach dem Muster der
      Barrierefreie-Informationstechnik-Verordnung (<abbr
        title="Barrierefreie-Informationstechnik-Verordnung"
        >BITV</abbr
      >
      2.0).
    </p>
    <p>
      F&uuml;r Dienste anderer Anbieter, etwa unseren Mitgliederbereich bei Microsoft, gilt sie
      nicht. Ihre Berichte findest du in der
      <NuxtLink to="/accessibility-statement/conformance-reports"
        >&Uuml;bersicht der Konformit&auml;tsberichte</NuxtLink
      >.
    </p>
  </section>
</template>
