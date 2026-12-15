<script setup lang="ts">
/**
 * Table of the conformance report of the website below a heading of the third level, which names
 * it: one row for each criterion, headed by its number, its name and, for WCAG, its level, with its
 * conformance and the remarks that explain it. On narrow screens the table scrolls sideways.
 */
import { useId } from 'vue'
import ScrollableTable from '~/components/patterns/ScrollableTable.vue'
import {
  CONFORMANCE_LEVEL_NAMES,
  type CriterionResult,
  type WcagResult,
} from '~/conformance-report'

defineProps<{
  /** Ratings of the criteria, in the order of the rows. */
  results: readonly (CriterionResult | WcagResult)[]
}>()

defineSlots<{
  /** Text of the heading that names the table, e.g. its number and the criteria that it rates. */
  title(): unknown
}>()

/**
 * ID of the heading that names the table.
 */
const headingId = useId()

/**
 * Names a criterion in the header of its row.
 *
 * @param result - Rating of the criterion.
 * @returns Number and name of the criterion, followed by its level if it has one.
 */
function nameCriterion(result: CriterionResult | WcagResult): string {
  const criterion = `${result.id} ${result.name}`
  return 'level' in result ? `${criterion} (Stufe ${result.level})` : criterion
}
</script>

<template>
  <div class="conformance-table">
    <h3 :id="headingId"><slot name="title" /></h3>
    <ScrollableTable
      :labelled-by="headingId"
      scroll-hint="Scrolle oder wische seitlich, um alle Spalten zu sehen."
    >
      <table :aria-labelledby="headingId">
        <thead>
          <tr>
            <th scope="col" class="criterion">Kriterium</th>
            <th scope="col" class="conformance">Konformit&auml;t</th>
            <th scope="col">Bemerkungen</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="result in results" :key="result.id">
            <th scope="row">{{ nameCriterion(result) }}</th>
            <td>{{ CONFORMANCE_LEVEL_NAMES[result.conformance] }}</td>
            <td>{{ result.remarks }}</td>
          </tr>
        </tbody>
      </table>
    </ScrollableTable>
  </div>
</template>

<style scoped>
@reference "../../../../assets/css/main.css";

table {
  @apply max-w-5xl;
}

th,
td {
  @apply text-start align-top;
}

th.criterion {
  @apply w-60;
}

th.conformance {
  @apply w-36;
}
</style>
