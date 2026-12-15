<script setup lang="ts">
/**
 * Header of the privacy policy: its title, a lead that says what the page tells and an
 * introduction that names the law it follows.
 */
import PageHeader from '~/components/layout/PageHeader.vue'
</script>

<template>
  <PageHeader>
    <template #title>Datenschutz&shy;erkl&auml;rung</template>
    <p>
      Hier erf&auml;hrst du, welche Daten wir verarbeiten, wof&uuml;r wir sie brauchen und welche
      Rechte du hast.
    </p>
    <template #introduction>
      <p>
        Die Regeln daf&uuml;r stehen vor allem in der Datenschutz-Grundverordnung der
        Europ&auml;ischen Union, kurz <abbr title="Datenschutz-Grundverordnung">DSGVO</abbr>.
      </p>
    </template>
  </PageHeader>
</template>
