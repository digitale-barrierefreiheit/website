<script lang="ts" setup>
import Content from '@/components/layout/Content.vue'
</script>

<template>
  <div class="header-image"></div>
  <Content>
    <header>
      <h1>Overlay-Tools im Check: Schnelll&ouml;sung mit Nebenwirkungen</h1>
    </header>
    <div class="right-aligned">
      <p>
        <strong
          >Overlay-Tools wirken auf den ersten Blick hilfreich - doch sie schaffen keine echte
          Barrierefreiheit und k&ouml;nnen bestehende Probleme sogar versch&auml;rfen.</strong
        >
      </p>
      <p>
        Digitale Barrierefreiheit ist ein Menschenrecht und in Deutschland gesetzlich verankert -
        unter anderem durch die Barrierefreie-Informationstechnik-Verordnung (<abbr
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
        beheben sie nicht - und sind keine nachhaltige L&ouml;sung.
      </p>
    </div>
  </Content>
</template>

<style scoped>
@reference '../../../../assets/css/main.css';

.header-image {
  @apply bg-cover bg-no-repeat bg-center;
  @apply block min-h-100 sm:min-h-110 md:min-h-120 lg:min-h-130 xl:min-h-140 2xl:min-h-150;
  @apply print:hidden print:min-h-auto print:h-auto print:bg-transparent;
  background-image: url('@/assets/images/kb/overlay-tools/overlaysheader.webp');
}

header {
  @apply my-15 border-b-1 border-b-black;
  @apply print:border-0 print:my-0;
}

h1 {
  @apply py-10 w-full md:w-3/4 lg:w-5/9 xl:w-1/2 text-2xl sm:text-5xl font-extrabold leading-normal;
  @apply print:text-4xl print:py-5;
}

strong {
  @apply text-2xl;
  @apply print:text-xl;
}

div.right-aligned {
  @apply my-15 ml-auto py-5 w-full md:w-3/4 lg:w-5/9 xl:w-1/2;
  @apply print:m-0 print:p-0;
}

.call-to-action {
  @apply italic;
}
</style>
