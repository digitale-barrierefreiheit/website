<script lang="ts" setup>
/**
 * Header of the article about overlay tools: its title, a lead that sums up why overlay tools do
 * not make websites accessible, and an introduction to what they promise and why experts warn
 * against them.
 */
import PageHeader from '~/components/layout/PageHeader.vue'
import headerImage from '~/assets/images/kb/overlay-tools/overlaysheader.webp'
</script>

<template>
  <PageHeader :image="{ src: headerImage, width: 1536, height: 1024 }">
    <template #title>Overlay-Tools im Check: Schnelll&ouml;sung mit Nebenwirkungen</template>
    <p>
      Overlay-Tools wirken auf den ersten Blick hilfreich &ndash; doch sie schaffen keine echte
      Barrierefreiheit und k&ouml;nnen bestehende Probleme sogar versch&auml;rfen.
    </p>
    <template #introduction>
      <p>
        Digitale Barrierefreiheit ist ein Menschenrecht und in Deutschland gesetzlich verankert
        &ndash; unter anderem durch die Barrierefreie-Informationstechnik-Verordnung (<abbr
          title="Barrierefreie-Informationstechnik-Verordnung"
          >BITV</abbr
        >) und das Barrierefreiheitsst&auml;rkungsgesetz (<abbr
          title="Barrierefreiheitsst&auml;rkungsgesetz"
          >BFSG</abbr
        >). Um diesen Anforderungen gerecht zu werden, setzen manche Website-Betreiber auf
        sogenannte Overlay-Tools: Dies sind kleine Zusatzmodule, die per Mausklick Funktionen wie
        gr&ouml;&szlig;ere Schrift, Kontraste oder Vorleseoptionen anbieten.
      </p>
      <p>
        Doch diese L&ouml;sungen greifen zu kurz. Die eingesetzten Skripte ver&auml;ndern lediglich
        die Oberfl&auml;che, nicht aber den Quellcode der Website und damit auch nicht deren
        strukturelle Zug&auml;nglichkeit. Zahlreiche Fachstellen, Behindertenverb&auml;nde und
        internationale Organisationen warnen deshalb: Overlay-Tools &uuml;berdecken Barrieren, sie
        beheben sie nicht &ndash; und sind keine nachhaltige L&ouml;sung.
      </p>
    </template>
  </PageHeader>
</template>
