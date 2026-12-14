<script lang="ts" setup>
import Content from '@/components/layout/Content.vue'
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
      <h3>Tabellarische Gegen&uuml;berstellung</h3>
      <table class="table-fixed">
        <thead>
          <tr>
            <th class="hide w-1/4 md:w-1/3">Kriterium</th>
            <th class="w-1/4 md:w-2/9">
              <a href="https://anatom5.de/leistungen/barrierefreiheit-bitv/testen-bitv-wcag">
                Anatom5
              </a>
            </th>
            <th class="w-1/4 md:w-2/9">
              <a href="https://www.digiaccess.org/produkte/digi-scan/"> Digiaccess</a>
            </th>
            <th class="w-1/4 md:w-2/9">
              <a href="https://gsp-software.eu/hurdenlosaudit/"> GSP Software</a>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th class="text-start">
              <a href="#dt-vollstaendige-pruefung">Vollst&auml;ndige Pr&uuml;fung</a>
            </th>
            <td class="neutral">Nicht bekannt</td>
            <td class="neutral">Nicht bekannt</td>
            <td class="good">Ja</td>
          </tr>
          <tr>
            <th class="text-start">
              <a href="#dt-automatische-pruefung">Automatische Pr&uuml;fung </a>
            </th>
            <td class="neutral">Nicht bekannt</td>
            <td class="neutral">Nicht bekannt</td>
            <td class="good">Nein</td>
          </tr>
          <tr>
            <th class="text-start">
              <a href="#dt-manuelle-pruefung">Manuelle Pr&uuml;fung </a>
            </th>
            <td class="neutral">Nicht bekannt</td>
            <td class="neutral">Nicht bekannt</td>
            <td class="good">Nein</td>
          </tr>
          <tr>
            <th class="text-start">
              <a href="#dt-kombipruefung">Kombipr&uuml;fung</a>
            </th>
            <td class="neutral">Nicht bekannt</td>
            <td class="neutral">Nicht bekannt</td>
            <td class="good">Ja</td>
          </tr>
          <tr>
            <th class="text-start">Gepr&uuml;fte Standards</th>
            <td class="neutral">Nicht bekannt</td>
            <td class="neutral">Nicht bekannt</td>
            <td class="good">
              <ul>
                <li>WCAG 2.1</li>
                <li>WCAG 2.2 (Level AA, AAA)</li>
              </ul>
            </td>
          </tr>
          <tr>
            <th class="text-start">Zahl gepr&uuml;fter WCAG Richtlinien</th>
            <td class="neutral">Nicht bekannt</td>
            <td class="neutral">Nicht bekannt</td>
            <td class="good">49</td>
          </tr>
          <tr>
            <th class="text-start">
              <a href="#dt-einmal-audit"> Einmal-Audit </a>
            </th>
            <td class="good">Ja</td>
            <td class="good">Ja</td>
            <td class="good">Ja</td>
          </tr>
          <tr>
            <th class="text-start">
              <a href="#dt-regelmaessige-audits">Regelm&auml;&szlig;ige Audits</a>
            </th>
            <td class="neutral">Nicht bekannt</td>
            <td class="neutral">Nicht bekannt</td>
            <td class="good">Ja</td>
          </tr>
          <tr>
            <th class="text-start">
              <a href="#dt-preisinfo">Preisinfo </a>
            </th>
            <td class="bad">Nein</td>
            <td class="bad">Nein</td>
            <td class="good">Ja</td>
          </tr>
          <tr>
            <th class="text-start">
              <a href="#dt-preisniveau">Preisniveau</a>
            </th>
            <td class="tolerable">Auf Anfrage</td>
            <td class="tolerable">Auf Anfrage</td>
            <td class="good">239 &euro;</td>
          </tr>
          <tr>
            <th class="text-start">Zielgruppe</th>
            <td class="good">
              <ul>
                <li>Agenturen</li>
                <li>Firmen</li>
                <li>Beh&ouml;rden</li>
              </ul>
            </td>
            <td class="good">
              <ul>
                <li>Agenturen</li>
                <li>Firmen</li>
                <li>Beh&ouml;rden</li>
              </ul>
            </td>
            <td class="good">
              <ul>
                <li>Agenturen</li>
                <li>Firmen</li>
                <li>Beh&ouml;rden</li>
              </ul>
            </td>
          </tr>
          <tr>
            <th class="text-start">
              <a href="#dt-pruefbericht-filterbar">Pr&uuml;fbericht filterbar</a>
            </th>
            <td class="neutral">Nicht bekannt</td>
            <td class="neutral">Nicht bekannt</td>
            <td class="good">Ja</td>
          </tr>
          <tr>
            <th class="text-start">
              <a href="#dt-pruefbericht-sortierbar">Pr&uuml;fbericht sortierbar</a>
            </th>
            <td class="neutral">Nicht bekannt</td>
            <td class="neutral">Nicht bekannt</td>
            <td class="good">Ja</td>
          </tr>
          <tr>
            <th class="text-start">
              <a href="#dt-pruefbericht-aggregierbar">Pr&uuml;fbericht aggregierbar</a>
            </th>
            <td class="neutral">Nicht bekannt</td>
            <td class="neutral">Nicht bekannt</td>
            <td class="good">Ja</td>
          </tr>
          <tr>
            <th class="text-start wrap-break-word">
              Pr&uuml;fbericht enth&auml;lt Korrekturvorschl&auml;ge sowie Handlungsempfehlungen
            </th>
            <td class="neutral">Nicht bekannt</td>
            <td class="neutral">Nicht bekannt</td>
            <td class="good">Ja</td>
          </tr>
          <tr>
            <th class="text-start"><a href="#dt-beratung">Beratung</a></th>
            <td class="good">Ja</td>
            <td class="good">Ja</td>
            <td class="good">Ja</td>
          </tr>
        </tbody>
      </table>
      <h3>Unsere Kriterien</h3>
      <dl>
        <dt>
          <a name="dt-vollstaendige-pruefung">Vollst&auml;ndige Pr&uuml;fung</a>
        </dt>
        <dd>
          Das Kriterium ist erf&uuml;llt, wenn ein Anbieter die Pr&uuml;fung aller Einzelseiten
          einer Website anbietet. Die Einzelseiten werden dabei &uuml;ber einen Crawler automatisch
          gefunden, alternativ kann auf eine Sitemap oder eine vorgegebene URL-Liste die Grundlage
          der Pr&uuml;fung sein.
        </dd>
        <dt>
          <a name="dt-automatische-pruefung">Automatische Pr&uuml;fung </a>
        </dt>
        <dd>
          Die Website wird nur mit einem automatischen Tool auf Verst&ouml;&szlig;e gegen die WCAG
          gepr&uuml;ft.
        </dd>
        <dt>
          <a name="dt-manuelle-pruefung">Manuelle Pr&uuml;fung </a>
        </dt>
        <dd>Die Website wird nur manuell auf Verst&ouml;&szlig;e gegen die WCAG gepr&uuml;ft.</dd>
        <dt>
          <a name="dt-kombipruefung">Kombipr&uuml;fung </a>
        </dt>
        <dd>
          Die Website wird mit einem automatischen Tool auf Verst&ouml;&szlig;e gegen die WCAG
          gepr&uuml;ft und nicht automatisch pr&uuml;fbare Richtlinien werden manuell gepr&uuml;ft.
        </dd>
        <dt>
          <a name="dt-einmal-audit">Einmal-Audit </a>
        </dt>
        <dd>Die Website wird nur einmal gepr&uuml;ft (kein Abo).</dd>
        <dt>
          <a name="dt-regelmaessige-audits">Regelm&auml;&szlig;ige Audits</a>
        </dt>
        <dd>Die Website wird regelm&auml;&szlig;ig gepr&uuml;ft (Abo).</dd>
        <dt>
          <a name="dt-preisinfo">Preisinfo</a>
        </dt>
        <dd>
          Die Preise f&uuml;r eine Websitepr&uuml;fung sind direkt auf der Website des Anbieters
          einsehbar.
        </dd>
        <dt>
          <a name="dt-preisniveau">Preisniveau</a>
        </dt>
        <dd>
          Hier haben wir die Preise des Anbieters in den Preiskontext aller Anbieter eingeordnet.
          Grundlage ist der rechnerische Preis f&uuml;r eine einmalige Pr&uuml;fung einer Website
          mit 500 Einzelseiten.
        </dd>
        <dt>
          <a name="dt-pruefbericht-filterbar">Pr&uuml;fbericht filterbar</a>
        </dt>
        <dd>Der Pr&uuml;fbericht kann nach verschiedenen Kriterien gefiltert werden.</dd>
        <dt>
          <a name="dt-pruefbericht-sortierbar">Pr&ouml;fbericht sortierbar</a>
        </dt>
        <dd>Der Pr&uuml;fbericht kann nach verschiedenen Kriterien sortiert werden.</dd>
        <dt>
          <a name="dt-pruefbericht-aggregierbar">Pr&uuml;fbericht aggregierbar</a>
        </dt>
        <dd>Der Pr&uuml;fbericht kann nach verschiedenen Kriterien aggregiert werden.</dd>
        <dt>
          <a name="dt-beratung">Beratung</a>
        </dt>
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
  @apply mt-15 mb-10;
}

header h2 {
  @apply text-3xl sm:text-4xl font-bold;
}

h3 {
  @apply mt-10 mb-5;
}

table th,
table td {
  @apply p-3;
}

table th {
  @apply bg-sky-700;
}

table thead th {
  @apply bg-sky-900;
}

table th.hide {
  @apply hidden border-0 bg-transparent;
}

.comparison {
  @apply overflow-x-auto;
}

table td.neutral {
  @apply bg-gray-100 dark:bg-gray-800;
}

table td.bad {
  @apply bg-red-100 dark:bg-red-950;
}

table td.tolerable {
  @apply bg-yellow-100 dark:bg-yellow-950;
}

table td.good {
  @apply bg-green-100 dark:bg-green-950;
}

dt a {
  @apply font-bold text-gray-900 no-underline dark:text-white;
}
</style>
