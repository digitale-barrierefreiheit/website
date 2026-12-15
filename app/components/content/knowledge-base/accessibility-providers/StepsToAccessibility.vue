<script lang="ts" setup>
/**
 * Section of the comparison of providers on the six steps that make digital offers accessible for
 * good, in their order.
 */
import Content from '@/components/layout/Content.vue'
import Card from '@/components/patterns/Card.vue'
import CardList from '@/components/patterns/CardList.vue'
</script>

<template>
  <Content class="steps-to-accessibility">
    <header>
      <h2>In 6 Schritten zur digitalen Barrierefreiheit</h2>
    </header>
    <p>
      Barrierefreiheit ist kein Haken im System, sondern ein Prozess. Wer digitale Angebote
      nachhaltig zug&auml;nglich machen will, braucht mehr als ein automatisiertes Testtool oder ein
      Plugin. Entscheidend ist ein klar strukturierter Ablauf: von der gr&uuml;ndlichen Analyse
      &uuml;ber technische und inhaltliche Korrekturen bis hin zu Schulung und dauerhafter
      Qualit&auml;tssicherung.
    </p>
    <p>
      Die folgenden sechs Schritte bilden eine effektive Vorgehensweise, mit der gesetzliche
      Vorgaben erf&uuml;llt und echte digitale Teilhabe erm&ouml;glicht werden: im Sinne der
      betroffenen Menschen.
    </p>
    <CardList class="steps" ordered>
      <Card :heading-level="3">
        <template #title>Bestandsanalyse</template>
        <p>
          Die Website wird gr&uuml;ndlich gepr&uuml;ft: Seite f&uuml;r Seite. Automatisierte Tools
          reichen daf&uuml;r nicht aus. Nur ein vollst&auml;ndiges Audit deckt alle Barrieren auf.
        </p>
      </Card>
      <Card :heading-level="3">
        <template #title>Technische Korrektur</template>
        <p>
          Webagentur oder Entwickler setzen die technischen Anpassungen um &ndash; auf Basis der
          Analyse, mit dem Ziel: gesetzeskonforme, zug&auml;ngliche Websites.
        </p>
      </Card>
      <Card :heading-level="3">
        <template #title>Inhaltliche Korrektur</template>
        <p>
          Texte, Bilder, <abbr title="Portable Document Format">PDF</abbr>s und Strukturen werden
          angepasst. Redaktionelle Barrieren werden beseitigt &ndash; verst&auml;ndlich, klar und
          inklusiv.
        </p>
      </Card>
      <Card :heading-level="3">
        <template #title>Nachpr&uuml;fung</template>
        <p>
          Ein zweites Audit dokumentiert, ob die Korrekturen erfolgreich waren. Nur so l&auml;sst
          sich echte Barrierefreiheit nachweisen.
        </p>
      </Card>
      <Card :heading-level="3">
        <template #title>Schulung des Teams</template>
        <p>
          Redakteur<span class="gender-colon"></span>innen werden geschult, um neue Inhalte
          barrierefrei zu pflegen und neue Fehler von Anfang an zu vermeiden.
        </p>
      </Card>
      <Card :heading-level="3">
        <template #title>Regelm&auml;&szlig;ige Audits</template>
        <p>
          Barrierefreiheit ist kein einmaliges Projekt. Regelm&auml;&szlig;ige Pr&uuml;fungen
          stellen sicher, dass sie dauerhaft erhalten bleibt.
        </p>
      </Card>
    </CardList>
  </Content>
</template>

<style scoped>
@reference '../../../../assets/css/main.css';

.steps-to-accessibility {
  @apply py-section;
  @apply print:py-0;
}

h2 {
  @apply my-5;
}

p {
  @apply max-w-reading;
}

.steps {
  @apply mt-8;
}
</style>
