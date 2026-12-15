<script lang="ts" setup>
/**
 * Section of the article about overlay tools on the four reasons why they are no lasting solution.
 */
import Content from '@/components/layout/Content.vue'
import Card from '@/components/patterns/Card.vue'
import CardList from '@/components/patterns/CardList.vue'
import crossSymbol from '@/assets/images/kb/overlay-tools/circle-with-cross.svg'
</script>

<template>
  <Content>
    <header>
      <h2>Warum Overlay-Tools keine nachhaltige L&ouml;sung sind</h2>
    </header>
    <CardList class="reasons">
      <Card :heading-level="3" :symbol="crossSymbol">
        <template #title>Oberfl&auml;chliche L&ouml;sung</template>
        <p>
          Overlay-Tools adressieren meist nur sichtbare Aspekte der Barrierefreiheit, wie
          Farbkontraste oder Schriftgr&ouml;&szlig;en. Tiefgreifende strukturelle Probleme, wie
          fehlende Alternativtexte f&uuml;r Bilder, unzureichende Tastaturnavigation oder
          fehlerhafte semantische Strukturen, bleiben bestehen. Automatisierte Werkzeuge erkennen
          und beheben lediglich etwa 20&ndash;30&#x202F;% der Barrieren; der Gro&szlig;teil
          erfordert manuelle &Uuml;berpr&uuml;fung und Anpassung.
        </p>
      </Card>
      <Card :heading-level="3" :symbol="crossSymbol">
        <template #title>Beeintr&auml;chtigung assistiver Technologien</template>
        <p>
          Viele Nutzer mit Behinderungen verwenden eigene assistive Technologien, wie Screenreader
          oder spezielle Eingabeger&auml;te, die individuell konfiguriert sind. Overlay-Tools
          k&ouml;nnen diese Technologien st&ouml;ren oder sogar unbrauchbar machen, indem sie eigene
          Funktionen dar&uuml;berlegen, die nicht mit den bestehenden Einstellungen kompatibel sind.
        </p>
      </Card>
      <Card :heading-level="3" :symbol="crossSymbol">
        <template #title>Falsches Sicherheitsgef&uuml;hl</template>
        <p>
          Die Verwendung von Overlay-Tools kann ein tr&uuml;gerisches Gef&uuml;hl der Sicherheit
          vermitteln, dass die Website barrierefrei sei. Tats&auml;chlich erf&uuml;llen diese Tools
          jedoch nicht die Anforderungen der Web Content Accessibility Guidelines (<abbr
            title="Web Content Accessibility Guidelines"
            >WCAG</abbr
          >) oder gesetzlicher Vorgaben wie dem Americans with Disabilities Act (<abbr
            title="Americans with Disabilities Act"
            >ADA</abbr
          >). In den <abbr title="Vereinigte Staaten von Amerika">USA</abbr> wurden 2023 &uuml;ber
          900 Klagen gegen Websites eingereicht, die trotz Einsatzes von Overlay-Tools nicht
          barrierefrei waren. Der
          <abbr title="Deutscher Blinden- und Sehbehindertenverband e.V.">DBSV</abbr> warnt:
          &bdquo;Overlay-Tools bieten keine Rechtssicherheit &ndash; sie wiegen Betreiber in
          falscher Sicherheit.&ldquo;
        </p>
      </Card>
      <Card :heading-level="3" :symbol="crossSymbol">
        <template #title>Performance und Datenschutz</template>
        <p>
          Overlay-Tools k&ouml;nnen die Ladezeiten von Websites verl&auml;ngern, da sie
          zus&auml;tzliche Skripte laden m&uuml;ssen. Zudem besteht die Gefahr, dass diese Tools
          Nutzerdaten sammeln und speichern, was datenschutzrechtliche Bedenken aufwirft,
          insbesondere im Hinblick auf die Datenschutz-Grundverordnung (<abbr
            title="Datenschutz-Grundverordnung"
            >DSGVO</abbr
          >).
        </p>
      </Card>
    </CardList>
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

.reasons {
  @apply pb-section;
  @apply print:pb-0;
}
</style>
