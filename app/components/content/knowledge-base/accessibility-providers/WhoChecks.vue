<script lang="ts" setup>
/**
 * Comparison of providers of accessibility audits: how the association collected the information,
 * a table of the answers of the providers to its criteria with their ratings, and the definitions
 * of the criteria. On narrow screens only the table scrolls sideways, in a region that keyboard
 * users can reach, while the column of the criteria stays in view.
 */
import { useId } from 'vue'
import Content from '@/components/layout/Content.vue'
import RatedCell from './RatedCell.vue'
import RatingLegend from './RatingLegend.vue'

/**
 * ID of the heading that names the table.
 */
const tableHeadingId = useId()
</script>

<template>
  <Content>
    <header>
      <h2>Wer pr&uuml;ft wirklich auf Barrierefreiheit?</h2>
    </header>
    <div class="comparison-intro">
      <p>
        Im Juni 2025 haben wir als Verein mehrere Dienstleister kontaktiert, die Pr&uuml;fungen zur
        digitalen Barrierefreiheit anbieten. Ziel war es, ein realistisches und vergleichbares Bild
        ihrer Leistungen, Methoden und Standards zu gewinnen. Zu diesem Zweck haben wir allen
        Anbietern denselben strukturierten Fragenkatalog zugesandt.
      </p>
      <p>
        Bislang haben wir nur von einem Anbieter, der GSP-Software&nbsp;GmbH, eine vollst&auml;ndige
        R&uuml;ckmeldung mit ausgef&uuml;lltem Fragebogen erhalten. F&uuml;r alle anderen Anbieter
        basiert unsere Einsch&auml;tzung ausschlie&szlig;lich auf &ouml;ffentlich zug&auml;nglichen
        Informationen, insbesondere den Angaben auf deren Websites.
      </p>
      <p>
        Der Vergleich erhebt keinen Anspruch auf Vollst&auml;ndigkeit, sondern soll Orientierung
        geben: Welche Pr&uuml;fverfahren kommen zum Einsatz? Wird manuell gepr&uuml;ft? Gibt es
        einen Pr&uuml;fbericht? Und wie transparent und nachvollziehbar sind die Leistungen?
      </p>
    </div>
    <div class="comparison">
      <h3 :id="tableHeadingId">Tabellarische Gegen&uuml;berstellung</h3>
      <RatingLegend />
      <p class="scroll-hint">Scrolle oder wische seitlich, um alle Anbieter zu sehen.</p>
      <div class="table-scroll" role="region" tabindex="0" :aria-labelledby="tableHeadingId">
        <table :aria-labelledby="tableHeadingId">
          <thead>
            <tr>
              <th scope="col" class="criterion">Kriterium</th>
              <th scope="col" class="provider">
                <a href="https://anatom5.de/leistungen/barrierefreiheit-bitv/testen-bitv-wcag">
                  Anatom5
                </a>
              </th>
              <th scope="col" class="provider">
                <a href="https://www.digiaccess.org/produkte/digi-scan/"> Digiaccess</a>
              </th>
              <th scope="col" class="provider">
                <a href="https://gsp-software.eu/hurdenlosaudit/"> GSP Software</a>
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <a href="#dt-vollstaendige-pruefung">Vollst&auml;ndige Pr&uuml;fung</a>
              </th>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="positive">Ja</RatedCell>
            </tr>
            <tr>
              <th scope="row">
                <a href="#dt-automatische-pruefung">Automatische Pr&uuml;fung </a>
              </th>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="positive">Nein</RatedCell>
            </tr>
            <tr>
              <th scope="row">
                <a href="#dt-manuelle-pruefung">Manuelle Pr&uuml;fung </a>
              </th>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="positive">Nein</RatedCell>
            </tr>
            <tr>
              <th scope="row">
                <a href="#dt-kombipruefung">Kombipr&uuml;fung</a>
              </th>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="positive">Ja</RatedCell>
            </tr>
            <tr>
              <th scope="row">Gepr&uuml;fte Standards</th>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="positive">
                <ul>
                  <li>WCAG 2.1</li>
                  <li>WCAG 2.2 (Level AA, AAA)</li>
                </ul>
              </RatedCell>
            </tr>
            <tr>
              <th scope="row">Zahl gepr&uuml;fter WCAG-Richtlinien</th>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="positive">49</RatedCell>
            </tr>
            <tr>
              <th scope="row">
                <a href="#dt-einmal-audit"> Einmal-Audit </a>
              </th>
              <RatedCell rating="positive">Ja</RatedCell>
              <RatedCell rating="positive">Ja</RatedCell>
              <RatedCell rating="positive">Ja</RatedCell>
            </tr>
            <tr>
              <th scope="row">
                <a href="#dt-regelmaessige-audits">Regelm&auml;&szlig;ige Audits</a>
              </th>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="positive">Ja</RatedCell>
            </tr>
            <tr>
              <th scope="row">
                <a href="#dt-preisinfo">Preisinfo </a>
              </th>
              <RatedCell rating="negative">Nein</RatedCell>
              <RatedCell rating="negative">Nein</RatedCell>
              <RatedCell rating="positive">Ja</RatedCell>
            </tr>
            <tr>
              <th scope="row">
                <a href="#dt-preisniveau">Preisniveau</a>
              </th>
              <RatedCell rating="limited">Auf Anfrage</RatedCell>
              <RatedCell rating="limited">Auf Anfrage</RatedCell>
              <RatedCell rating="positive">239 &euro;</RatedCell>
            </tr>
            <tr>
              <th scope="row">Zielgruppe</th>
              <RatedCell rating="positive">
                <ul>
                  <li>Agenturen</li>
                  <li>Firmen</li>
                  <li>Beh&ouml;rden</li>
                </ul>
              </RatedCell>
              <RatedCell rating="positive">
                <ul>
                  <li>Agenturen</li>
                  <li>Firmen</li>
                  <li>Beh&ouml;rden</li>
                </ul>
              </RatedCell>
              <RatedCell rating="positive">
                <ul>
                  <li>Agenturen</li>
                  <li>Firmen</li>
                  <li>Beh&ouml;rden</li>
                </ul>
              </RatedCell>
            </tr>
            <tr>
              <th scope="row">
                <a href="#dt-pruefbericht-filterbar">Pr&uuml;fbericht filterbar</a>
              </th>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="positive">Ja</RatedCell>
            </tr>
            <tr>
              <th scope="row">
                <a href="#dt-pruefbericht-sortierbar">Pr&uuml;fbericht sortierbar</a>
              </th>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="positive">Ja</RatedCell>
            </tr>
            <tr>
              <th scope="row">
                <a href="#dt-pruefbericht-aggregierbar">Pr&uuml;fbericht aggregierbar</a>
              </th>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="positive">Ja</RatedCell>
            </tr>
            <tr>
              <th scope="row">
                Pr&uuml;fbericht enth&auml;lt Korrektur&shy;vorschl&auml;ge sowie
                Handlungs&shy;empfehlungen
              </th>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="unknown">Nicht bekannt</RatedCell>
              <RatedCell rating="positive">Ja</RatedCell>
            </tr>
            <tr>
              <th scope="row"><a href="#dt-beratung">Beratung</a></th>
              <RatedCell rating="positive">Ja</RatedCell>
              <RatedCell rating="positive">Ja</RatedCell>
              <RatedCell rating="positive">Ja</RatedCell>
            </tr>
          </tbody>
        </table>
      </div>
      <h3>Unsere Kriterien</h3>
      <dl>
        <dt id="dt-vollstaendige-pruefung">Vollst&auml;ndige Pr&uuml;fung</dt>
        <dd>
          Das Kriterium ist erf&uuml;llt, wenn ein Anbieter die Pr&uuml;fung aller Einzelseiten
          einer Website anbietet. Die Einzelseiten werden dabei &uuml;ber einen Crawler automatisch
          gefunden, alternativ kann auf eine Sitemap oder eine vorgegebene URL-Liste die Grundlage
          der Pr&uuml;fung sein.
        </dd>
        <dt id="dt-automatische-pruefung">Automatische Pr&uuml;fung</dt>
        <dd>
          Die Website wird nur mit einem automatischen Tool auf Verst&ouml;&szlig;e gegen die WCAG
          gepr&uuml;ft.
        </dd>
        <dt id="dt-manuelle-pruefung">Manuelle Pr&uuml;fung</dt>
        <dd>Die Website wird nur manuell auf Verst&ouml;&szlig;e gegen die WCAG gepr&uuml;ft.</dd>
        <dt id="dt-kombipruefung">Kombipr&uuml;fung</dt>
        <dd>
          Die Website wird mit einem automatischen Tool auf Verst&ouml;&szlig;e gegen die WCAG
          gepr&uuml;ft und nicht automatisch pr&uuml;fbare Richtlinien werden manuell gepr&uuml;ft.
        </dd>
        <dt id="dt-einmal-audit">Einmal-Audit</dt>
        <dd>Die Website wird nur einmal gepr&uuml;ft (kein Abo).</dd>
        <dt id="dt-regelmaessige-audits">Regelm&auml;&szlig;ige Audits</dt>
        <dd>Die Website wird regelm&auml;&szlig;ig gepr&uuml;ft (Abo).</dd>
        <dt id="dt-preisinfo">Preisinfo</dt>
        <dd>
          Die Preise f&uuml;r eine Websitepr&uuml;fung sind direkt auf der Website des Anbieters
          einsehbar.
        </dd>
        <dt id="dt-preisniveau">Preisniveau</dt>
        <dd>
          Hier haben wir die Preise des Anbieters in den Preiskontext aller Anbieter eingeordnet.
          Grundlage ist der rechnerische Preis f&uuml;r eine einmalige Pr&uuml;fung einer Website
          mit 500 Einzelseiten.
        </dd>
        <dt id="dt-pruefbericht-filterbar">Pr&uuml;fbericht filterbar</dt>
        <dd>Der Pr&uuml;fbericht kann nach verschiedenen Kriterien gefiltert werden.</dd>
        <dt id="dt-pruefbericht-sortierbar">Pr&uuml;fbericht sortierbar</dt>
        <dd>Der Pr&uuml;fbericht kann nach verschiedenen Kriterien sortiert werden.</dd>
        <dt id="dt-pruefbericht-aggregierbar">Pr&uuml;fbericht aggregierbar</dt>
        <dd>Der Pr&uuml;fbericht kann nach verschiedenen Kriterien aggregiert werden.</dd>
        <dt id="dt-beratung">Beratung</dt>
        <dd>
          Der Dienstleister bietet neben den Audits auch Beratung zum Thema digitale
          Barrierefreiheit an.
        </dd>
      </dl>
    </div>
  </Content>
</template>

<style scoped>
@reference '../../../../assets/css/main.css';

header {
  @apply mt-section mb-10;
}

h3 {
  @apply mt-10 mb-5;
}

.comparison-intro p {
  @apply max-w-reading;
}

.comparison dl {
  @apply md:grid md:grid-cols-[16rem_1fr] md:gap-x-8 md:gap-y-3 md:space-y-0;
}

.comparison dd {
  @apply max-w-reading md:ml-0;
}

.comparison {
  @apply mb-section;
  container-type: inline-size;
}

.scroll-hint {
  @apply hidden;
}

@container (width < 38rem) {
  .scroll-hint {
    @apply block;
  }
}

.table-scroll {
  @apply overflow-x-auto scroll-pl-36;
  @apply print:overflow-visible;
}

.table-scroll table {
  @apply w-full min-w-[38rem] border-separate border-spacing-0 border-0 border-t border-l;
  @apply print:min-w-0;
}

.table-scroll th,
.table-scroll td {
  @apply p-3 border-0 border-r border-b;
}

.table-scroll tr > :first-child {
  @apply sticky left-0 z-1 shadow-[0.25rem_0_0.375rem_-0.125rem_rgb(0_0_0/0.35)];
  @apply print:static print:shadow-none;
}

table th {
  @apply bg-brand-blue-dark;
  @apply print:bg-gray-300;
}

table thead th {
  @apply bg-brand-navy;
  @apply print:bg-gray-400;
}

table thead th.criterion {
  @apply w-36 md:w-1/3;
}

table thead th.provider {
  @apply w-1/4 md:w-2/9;
}

table tbody th {
  @apply text-start;
}
</style>
