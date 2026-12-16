<script setup lang="ts">
/**
 * Details of the conformance report of the website: the product, its description, the date of the
 * report, the contact, the template, the standards and the methods of the evaluation.
 */
import { REPORT_DATE } from '~/conformance-report'
import { formatLongDate } from '~/dates'
</script>

<template>
  <section>
    <h2>Angaben zum Bericht</h2>
    <dl>
      <dt>Produkt</dt>
      <dd>
        Website des Vereins Digitale Barrierefreiheit e.V. unter digitale-barrierefreiheit.org
      </dd>
      <dt>Beschreibung</dt>
      <dd>
        Informationen &uuml;ber den Verein und &uuml;ber digitale Barrierefreiheit, Artikel zum
        Wissen &uuml;ber Barrierefreiheit, der Mitgliedsantrag und die Satzung als PDF
      </dd>
      <dt>Datum</dt>
      <dd>
        <time :datetime="REPORT_DATE">{{ formatLongDate(REPORT_DATE) }}</time>
      </dd>
      <dt>Kontakt</dt>
      <dd>
        E-Mail an
        <a href="mailto:verein@digitale-barrierefreiheit.org"
          >verein@digitale-barrierefreiheit.org</a
        >
      </dd>
      <dt>Vorlage</dt>
      <dd>VPAT&reg; 2.5Rev EU</dd>
      <dt>Normen</dt>
      <dd>WCAG 2.2 in den Stufen A, AA und AAA und EN 301 549 V3.2.1</dd>
      <dt>Methoden</dt>
      <dd>
        Automatische Tests jeder Seite und des Mitgliedsantrags bei jeder &Auml;nderung, unter
        anderem mit axe-core, Pr&uuml;fung in einem Textbrowser und ohne JavaScript und Stylesheets,
        Durchsicht des Quelltexts und der Struktur des Mitgliedsantrags. Eine Pr&uuml;fung mit
        Screenreadern steht noch aus.
      </dd>
    </dl>
  </section>
</template>
