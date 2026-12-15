<script setup lang="ts">
/**
 * How the accessibility statement was made: its date, the method of the self-assessment, and how
 * often the statement is reviewed.
 */
import { REPORT_DATE } from '~/conformance-report'
import { formatLongDate } from '~/dates'
</script>

<template>
  <section>
    <h2>Erstellung dieser Erkl&auml;rung</h2>
    <p>
      Wir haben diese Erkl&auml;rung am
      <time :datetime="REPORT_DATE">{{ formatLongDate(REPORT_DATE) }}</time> erstellt. Sie beruht
      auf einer Selbstbewertung mit automatischen Tests und einer Durchsicht des Quelltexts. Wir
      &uuml;berpr&uuml;fen sie mindestens einmal im Jahr.
    </p>
  </section>
</template>
