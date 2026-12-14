<script lang="ts" setup>
import Content from '@/components/layout/Content.vue'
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
    <dl>
      <div>
        <dt>Bestandsanalyse</dt>
        <dd>
          Die Website wird gr&uuml;ndlich gepr&uuml;ft: Seite f&uuml;r Seite. Automatisierte Tools
          reichen daf&uuml;r nicht aus. Nur ein vollst&auml;ndiges Audit deckt alle Barrieren auf.
        </dd>
      </div>
      <div>
        <dt>Technische Korrektur</dt>
        <dd>
          Webagentur oder Entwickler setzen die technischen Anpassungen um - auf Basis der Analyse,
          mit dem Ziel: gesetzeskonforme, zug&auml;ngliche Websites.
        </dd>
      </div>
      <div>
        <dt>Inhaltliche Korrektur</dt>
        <dd>
          Texte, Bilder, <abbr title="Portable Document Format">PDF</abbr>s und Strukturen werden
          angepasst. Redaktionelle Barrieren werden beseitigt - verst&auml;ndlich, klar und
          inklusiv.
        </dd>
      </div>
      <div>
        <dt>Nachpr&uuml;fung</dt>
        <dd>
          Ein zweites Audit dokumentiert, ob die Korrekturen erfolgreich waren. Nur so l&auml;sst
          sich echte Barrierefreiheit nachweisen.
        </dd>
      </div>
      <div>
        <dt>Schulung des Teams</dt>
        <dd>
          Redakteur<span class="gender-colon"></span>innen werden geschult, um neue Inhalte
          barrierefrei zu pflegen und neue Fehler von Anfang an zu vermeiden.
        </dd>
      </div>
      <div>
        <dt>Regelm&auml;&szlig;ige Audits</dt>
        <dd>
          Barrierefreiheit ist kein einmaliges Projekt. Regelm&auml;&szlig;ige Pr&uuml;fungen
          stellen sicher, dass sie dauerhaft erhalten bleibt.
        </dd>
      </div>
    </dl>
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

dl {
  @apply grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 flex-wrap gap-5 [counter-reset:_step];
  @apply print:block;
}

dl > div {
  @apply flex flex-col gap-5 w-full m-0 p-card bg-brand-blue-dark dark:bg-brand-navy;
  @apply [counter-increment:_step];
  @apply print:block print:gap-0 print:p-0 print:mb-2 print:bg-transparent;
}

dl > div > dt {
  @apply before:block before:content-[counter(step,_decimal-leading-zero)] before:mb-5;
  @apply before:text-base before:font-mono;
  @apply text-xl sm:text-2xl font-bold leading-snug;
  @apply print:before:inline-block print:before:mr-2 print:before:text-lg print:text-xl;
}

dl > div > dd {
  @apply mx-0;
}
</style>
