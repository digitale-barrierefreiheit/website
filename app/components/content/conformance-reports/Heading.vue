<script setup lang="ts">
/**
 * Header of the register of conformance reports: its title, a lead that says what the page tells
 * and an introduction that explains what a conformance report is.
 */
import PageHeader from '~/components/layout/PageHeader.vue'
</script>

<template>
  <PageHeader>
    <template #title>Konformit&auml;ts&shy;berichte</template>
    <p>
      Wie barrierefrei sind unsere Website und die Dienste, die du &uuml;ber sie erreichst? Das
      beschreiben Konformit&auml;tsberichte.
    </p>
    <template #introduction>
      <p>
        Ein Konformit&auml;tsbericht, englisch
        <span lang="en">Accessibility Conformance Report</span>, zeigt f&uuml;r jede Anforderung
        einer Norm, ob ein Produkt sie erf&uuml;llt. Viele Hersteller nutzen daf&uuml;r die Vorlage
        VPAT&reg;. Der Name steht f&uuml;r
        <span lang="en">Voluntary Product Accessibility Template</span>: eine freiwillige Vorlage,
        mit der Hersteller die Barrierefreiheit ihrer Produkte beschreiben.
      </p>
    </template>
  </PageHeader>
</template>
