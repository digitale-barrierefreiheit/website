<script lang="ts" setup>
import Content from '@/components/layout/Content.vue'
</script>

<template>
  <Content>
    <header>
      <h2>Warum Overlay-Tools keine nachhaltige L&ouml;sung sind</h2>
    </header>
    <dl>
      <div>
        <dt>Oberfl&auml;chliche L&ouml;sung</dt>
        <dd>
          Overlay-Tools adressieren meist nur sichtbare Aspekte der Barrierefreiheit, wie
          Farbkontraste oder Schriftgr&ouml;&szlig;en. Tiefgreifende strukturelle Probleme, wie
          fehlende Alternativtexte f&uuml;r Bilder, unzureichende Tastaturnavigation oder
          fehlerhafte semantische Strukturen, bleiben bestehen. Automatisierte Werkzeuge erkennen
          und beheben lediglich etwa 20%-30% der Barrieren; der Gro&szlig;teil erfordert manuelle
          &Uuml;berpr&uuml;fung und Anpassung.
        </dd>
      </div>
      <div>
        <dt>Beeintr&auml;chtigung assistiver Technologien</dt>
        <dd>
          Viele Nutzer mit Behinderungen verwenden eigene assistive Technologien, wie Screenreader
          oder spezielle Eingabeger&auml;te, die individuell konfiguriert sind. Overlay-Tools
          k&ouml;nnen diese Technologien st&ouml;ren oder sogar unbrauchbar machen, indem sie eigene
          Funktionen dar&uuml;berlegen, die nicht mit den bestehenden Einstellungen kompatibel sind.
        </dd>
      </div>
      <div>
        <dt>Falsches Sicherheitsgef&uuml;hl</dt>
        <dd>
          Die Verwendung von Overlay-Tools kann ein tr&uuml;gerisches Gef&uuml;hl der Sicherheit
          vermitteln, dass die Website barrierefrei sei. Tats&auml;chlich erf&uuml;llen diese Tools
          jedoch nicht die Anforderungen der Web Content Accessibility Guidelines (<abbr
            title="Web Content Accessibility Guidelines"
            >WCAG</abbr
          >) oder gesetzlicher Vorgaben wie dem Americans with Disabilities Act (<abbr
            title="Americans with Disabilities Act"
            >ADA</abbr
          >). In den <abbr title="United States of Amerika">USA</abbr> wurden 2023 &uuml;ber 900
          Klagen gegen Websites eingereicht, die trotz Einsatzes von Overlay-Tools nicht
          barrierefrei waren. Der
          <abbr title="Deutscher Blinden- und Sehbehindertenverband e.V.">DBSV</abbr> warnt:
          &quot;Overlay-Tools bieten keine Rechtssicherheit - sie wiegen Betreiber in falscher
          Sicherheit.&quot;
        </dd>
      </div>
      <div>
        <dt>Performance und Datenschutz</dt>
        <dd>
          Overlay-Tools k&ouml;nnen die Ladezeiten von Websites verl&auml;ngern, da sie
          zus&auml;tzliche Skripte laden m&uuml;ssen. Zudem besteht die Gefahr, dass diese Tools
          Nutzerdaten sammeln und speichern, was datenschutzrechtliche Bedenken aufwirft,
          insbesondere im Hinblick auf die Datenschutz-Grundverordnung (<abbr
            title="Datenschutz-Grundverordnung"
            >DSGVO</abbr
          >).
        </dd>
      </div>
    </dl>
  </Content>
</template>

<style scoped>
@reference '../../../../assets/css/main.css';

header {
  @apply pt-section pb-10 text-center;
  @apply print:py-0 print:text-left;
}

header h2 {
  @apply mx-auto;
}

dl {
  @apply m-0 pb-section grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 flex-wrap gap-5;
  @apply print:block;
}

dl > div {
  @apply m-0 flex flex-col gap-5 w-full p-card bg-brand-blue-dark dark:bg-brand-navy;
  @apply print:block print:gap-0 print:p-0 print:bg-transparent;
}

dl > div > dt {
  @apply before:block before:content-[''] before:bg-cover before:size-7 before:mb-5;
  @apply m-0 text-xl font-bold leading-snug;
  @apply print:before:inline-block print:before:mr-2 print:before:text-lg print:text-xl;
}

dl > div > dt::before {
  background-image: url('@/assets/images/kb/overlay-tools/circle-with-cross.svg');
}

dl > div > dd {
  @apply m-0;
}
</style>
