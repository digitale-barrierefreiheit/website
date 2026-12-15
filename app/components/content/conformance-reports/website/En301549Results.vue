<script setup lang="ts">
/**
 * Results of the website for the clauses of the European standard EN 301 549 beyond the success
 * criteria of WCAG.
 */
import { EN_301_549_RESULTS } from '~/conformance-report'
import ConformanceTable from './ConformanceTable.vue'
</script>

<template>
  <section>
    <h2>EN 301 549</h2>
    <p>
      F&uuml;r Websites &uuml;bernimmt die EN 301 549 in Kapitel 9 die Erfolgskriterien der Stufen A
      und AA der WCAG 2.1. Ihre Ergebnisse stehen in den Tabellen 1 und 2. Tabelle 4 zeigt die
      &uuml;brigen Kapitel der Norm f&uuml;r Informations- und Kommunikationstechnik (<abbr
        title="Informations- und Kommunikationstechnik"
        >IKT</abbr
      >).
    </p>
    <ConformanceTable :results="EN_301_549_RESULTS">
      <template #title>Tabelle 4: Anforderungen der EN 301 549</template>
    </ConformanceTable>
  </section>
</template>
