<script setup lang="ts">
/**
 * Results of the website for the success criteria of WCAG 2.2, in one table for each level.
 */
import { WCAG_RESULTS } from '~/conformance-report'
import ConformanceTable from './ConformanceTable.vue'

/**
 * Levels of WCAG 2.2, in the order of their tables.
 */
const WCAG_LEVELS = ['A', 'AA', 'AAA'] as const
</script>

<template>
  <section>
    <h2>WCAG 2.2</h2>
    <ConformanceTable
      v-for="(level, index) in WCAG_LEVELS"
      :key="level"
      :results="WCAG_RESULTS.filter((result) => result.level === level)"
    >
      <template #title>Tabelle {{ index + 1 }}: Erfolgskriterien der Stufe {{ level }}</template>
    </ConformanceTable>
  </section>
</template>
