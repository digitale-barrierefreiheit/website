<script setup lang="ts">
/**
 * Scope of the accessibility statement: the website it covers, the model it follows, the
 * standards against which the website is measured and the services of other providers it does not
 * cover, with the way to their conformance reports.
 */
import { NuxtLink } from '#components'
</script>

<template>
  <section>
    <h2>Wof&uuml;r diese Erkl&auml;rung gilt</h2>
    <p>
      Diese Erkl&auml;rung gilt f&uuml;r unsere Website digitale-barrierefreiheit.org mit allen
      ihren Seiten und Dateien. Wir ver&ouml;ffentlichen sie freiwillig und folgen dabei dem Muster
      der Barrierefreie-Informationstechnik-Verordnung (<abbr
        title="Barrierefreie-Informationstechnik-Verordnung"
        >BITV</abbr
      >
      2.0).
    </p>
    <p>
      Wir messen unsere Website an den
      <span lang="en">Web Content Accessibility Guidelines</span> (<abbr
        title="Web Content Accessibility Guidelines"
        lang="en"
        >WCAG</abbr
      >) 2.2 und an der europ&auml;ischen Norm EN 301 549. Die WCAG haben drei Stufen: A, AA und
      AAA. Die Stufen A und AA wollen wir immer erf&uuml;llen, die Stufe AAA &uuml;berall, wo es
      m&ouml;glich ist.
    </p>
    <p>
      F&uuml;r Dienste anderer Anbieter, die du &uuml;ber unsere Website erreichst, etwa den
      Mitgliederbereich bei Microsoft oder unsere Profile in sozialen Netzwerken, gilt diese
      Erkl&auml;rung nicht. Was diese Anbieter &uuml;ber die Barrierefreiheit ihrer Dienste
      ver&ouml;ffentlichen, haben wir in der
      <NuxtLink to="/accessibility-statement/conformance-reports"
        >&Uuml;bersicht der Konformit&auml;tsberichte</NuxtLink
      >
      gesammelt.
    </p>
  </section>
</template>
