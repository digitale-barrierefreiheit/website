<script lang="ts" setup>
/**
 * Section of the article about overlay tools on the aids that browsers and operating systems
 * already offer.
 */
import Content from '@/components/layout/Content.vue'
</script>

<template>
  <Content class="what-a-browser-can">
    <div class="browser-can-intro">
      <header>
        <h2>Der Browser kann vieles l&auml;ngst</h2>
      </header>
      <p>
        Viele Funktionen, die Overlay-Tools versprechen &ndash; etwa Textvergr&ouml;&szlig;erung,
        Farbkontraste oder Vorlesehilfen &ndash; sind bereits fester Bestandteil moderner
        Betriebssysteme und Webbrowser. Nutzer<span class="gender-colon"></span>innen mit
        Einschr&auml;nkungen nutzen diese integrierten Hilfsmittel gezielt und individuell.
        Overlay-Widgets sind in vielen F&auml;llen nicht nur &uuml;berfl&uuml;ssig, sondern
        st&ouml;ren sogar bew&auml;hrte Assistenztechnologien.
      </p>
    </div>
    <div class="browser-features">
      <div>
        <h3>Textvergr&ouml;&szlig;erung</h3>
        <p>
          Alle g&auml;ngigen Browser (Chrome, Firefox, Edge, Safari) unterst&uuml;tzen bereits
          systemintegriertes Zoomen und vergr&ouml;&szlig;ern bei Bedarf den kompletten Seiteninhalt
          &ndash; unabh&auml;ngig von der eingebauten Gestaltung der Website.
        </p>
      </div>
      <div>
        <h3>Bildschirmleser</h3>
        <p>
          Programme wie <abbr title="NonVisual Desktop Access">NVDA</abbr>, VoiceOver oder
          <abbr title="Job Access With Speech">JAWS</abbr> sind darauf angewiesen, dass Websites
          semantisch korrekt aufgebaut sind (zum Beispiel mit <code>&lt;header&gt;</code>,
          <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code>, <code>&lt;footer&gt;</code> und so
          weiter). Overlay-Tools k&ouml;nnen diese grundlegenden strukturellen M&auml;ngel aber
          nicht beheben &ndash; und st&ouml;ren im schlimmsten Fall sogar die Ausgabe durch doppelte
          oder widerspr&uuml;chliche semantische Informationen.
        </p>
      </div>
      <div>
        <h3>Kontrastanpassung</h3>
        <p>
          Betriebssysteme wie Windows, macOS, Android und iOS bieten umfangreiche
          Darstellungsanpassungen, zum Beispiel hohen Kontrast oder Dunkelmodus. Diese greifen
          systemweit &ndash; und bieten wesentlich konsistentere Ergebnisse als
          JavaScript-gesteuerte Overlays, die sich oft mit anderen Stylesheets &uuml;berschneiden.
        </p>
      </div>
      <div>
        <h3>Tastaturbedienung</h3>
        <p>
          Die Navigation per Tastatur ist ein essenzieller Bestandteil der Barrierefreiheit &ndash;
          doch wenn die zugrundeliegende Website nicht entsprechend gestaltet ist (zum Beispiel
          durch Tab-Index, sichtbare Fokuszust&auml;nde, und so weiter), hilft auch ein Overlay
          nicht weiter. Browser unterst&uuml;tzen jedoch grunds&auml;tzlich die Tastatursteuerung,
          wenn die Website korrekt programmiert ist.
        </p>
      </div>
    </div>
  </Content>
</template>

<style scoped>
@reference '../../../../assets/css/main.css';

.what-a-browser-can {
  @apply py-section grid grid-cols-1 xl:grid-cols-2 gap-15;
  @apply print:block print:py-0;
}

h2 {
  @apply mb-5;
}

.browser-features {
  @apply grid grid-cols-1 sm:grid-cols-2 gap-x-15 gap-y-5;
  @apply print:block;
}

.browser-features > div {
  @apply flex flex-col py-7;
}

.browser-features > div > h3 {
  @apply before:block before:content-[''] before:size-7 before:mb-5 border-0;
  @apply before:bg-current before:mask-contain before:mask-no-repeat before:mask-top-left;
  @apply before:forced-color-adjust-none;
  @apply mb-2;
}

.browser-features > div > h3::before {
  mask-image: url('@/assets/images/kb/overlay-tools/check.svg');
}
</style>
