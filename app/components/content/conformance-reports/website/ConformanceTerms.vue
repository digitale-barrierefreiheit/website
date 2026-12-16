<script setup lang="ts">
/**
 * Terms of the ratings of the conformance report with what each of them means.
 */
import { CONFORMANCE_LEVEL_NAMES, type ConformanceLevel } from '~/conformance-report'

/**
 * Meaning of each rating of the report.
 */
const CONFORMANCE_LEVEL_DESCRIPTIONS: Readonly<Record<ConformanceLevel, string>> = {
  supports: 'Die Website erfüllt das Kriterium ohne bekannte Mängel.',
  'partially-supports': 'Ein Teil der Inhalte oder Funktionen erfüllt das Kriterium nicht.',
  'does-not-support': 'Die meisten Inhalte oder Funktionen erfüllen das Kriterium nicht.',
  'not-applicable':
    'Das Kriterium betrifft die Website nicht, weil sie keine solchen Inhalte hat, zum Beispiel keine Videos.',
  'not-evaluated':
    'Wir haben das Kriterium nicht geprüft. Diese Bewertung gibt es nur bei Kriterien der Stufe AAA.',
}
</script>

<template>
  <section>
    <h2>Begriffe</h2>
    <p>Die Tabellen bewerten jedes Kriterium mit einem dieser Begriffe:</p>
    <dl>
      <template v-for="(name, level) in CONFORMANCE_LEVEL_NAMES" :key="level">
        <dt>{{ name }}</dt>
        <dd>{{ CONFORMANCE_LEVEL_DESCRIPTIONS[level] }}</dd>
      </template>
    </dl>
  </section>
</template>
