<script setup lang="ts">
/**
 * Header of the conformance report of the website: its title, a lead that says what the report
 * shows and an introduction that names its template and leads to the accessibility statement.
 */
import { NuxtLink } from '#components'
import PageHeader from '~/components/layout/PageHeader.vue'
</script>

<template>
  <PageHeader>
    <template #title>Konformit&auml;ts&shy;bericht der Website</template>
    <p>
      Wie gut erf&uuml;llt unsere Website jede Anforderung der
      <span lang="en">Web Content Accessibility Guidelines</span> (<abbr
        title="Web Content Accessibility Guidelines"
        lang="en"
        >WCAG</abbr
      >) 2.2 und der europ&auml;ischen Norm EN 301 549? Das zeigt dieser Bericht.
    </p>
    <template #introduction>
      <p>
        Er folgt der Vorlage VPAT&reg; 2.5Rev EU. Eine Zusammenfassung findest du in unserer
        <NuxtLink to="/accessibility-statement">Erkl&auml;rung zur Barrierefreiheit</NuxtLink>.
      </p>
    </template>
  </PageHeader>
</template>
