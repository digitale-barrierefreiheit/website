<script lang="ts" setup>
import Content from '~/components/layout/Content.vue'
</script>

<template>
  <Content>
    <header>
      <h2>Digitale Barrierefreiheit geht uns alle an.</h2>
    </header>
    <div class="right-aligned">
      <h3>Barrierefreiheit betrifft weit mehr Menschen, als viele denken.</h3>
      <p>
        Nicht nur blinde oder sehbehinderte Menschen sto&szlig;en im digitalen Raum auf H&uuml;rden
        - auch motorische Einschr&auml;nkungen, kognitive Belastungen,
        H&ouml;rbeeintr&auml;chtigungen oder neurologische Erkrankungen k&ouml;nnen dazu
        f&uuml;hren, dass digitale Angebote nur schwer oder gar nicht nutzbar sind.
      </p>
      <p>
        Ob man keine Maus bedienen kann, Inhalte nicht versteht oder Videos ohne Untertitel nicht
        verfolgen kann - digitale Barrieren schlie&szlig;en aus, wo Teilhabe m&ouml;glich sein
        sollte.
      </p>
      <p>
        Barrierefreiheit ist deshalb kein Spezialthema, sondern ein gesellschaftliches Anliegen. Sie
        schafft Zug&auml;nglichkeit, Selbstbestimmung und Chancengleichheit - f&uuml;r Millionen
        Menschen, jeden Tag.
      </p>
    </div>
    <div class="cards">
      <div>
        <h3>Sehen</h3>
        <p>
          Millionen Menschen in Deutschland leben mit Sehbeeintr&auml;chtigungen: von
          Fehlsichtigkeit bis Farbenblindheit. Digitale Angebote m&uuml;ssen lesbar, kontrastreich
          und flexibel bedienbar sein.
        </p>
      </div>
      <div>
        <h3>Klicken</h3>
        <p>
          Motorische Einschr&auml;nkungen, Parkinson, Schlaganf&auml;lle oder Nervenerkrankungen
          erschweren die Bedienung von Maus und Tastatur. Barrierefreiheit schafft alternative Wege
          zur Interaktion.
        </p>
      </div>
      <div>
        <h3>Verstehen</h3>
        <p>
          Kognitive oder sensorische Einschr&auml;nkungen, Demenz,
          <abbr title="Aufmerksamkeitsdefizit- und Hyperaktivit&auml;tsst&ouml;rung">ADHS</abbr>
          oder H&ouml;rbehinderungen erfordern verst&auml;ndliche Sprache, klare Strukturen und
          Inhalte, die auch ohne Ton oder &Uuml;berforderung zug&auml;nglich sind.
        </p>
      </div>
    </div>
  </Content>
</template>

<style scoped>
@reference '../../../../assets/css/main.css';

header {
  @apply my-15 border-b-1 border-b-black;
  @apply print:border-0 print:my-0;
}

h2 {
  @apply py-10 w-full md:w-3/4 lg:w-5/9 xl:w-1/2 text-5xl font-extrabold leading-normal;
  @apply print:text-4xl print:py-5;
}

div.right-aligned {
  @apply my-15 ml-auto py-5 w-full md:w-3/4 lg:w-5/9 xl:w-1/2;
  @apply print:m-0 print:p-0;
}

h3 {
  @apply print:text-2xl;
}

div.cards {
  @apply flex flex-wrap gap-0;
  @apply print:block;
}

div.cards > div {
  @apply p-9 bg-sky-900 dark:bg-sky-950 text-white m-0;
  @apply sm:max-w-1/2 md:max-w-1/3 lg:max-w-1/3;
  @apply sm:border-b-1 sm:border-b-white md:border-b-0;
  @apply print:w-auto print:max-w-full print:text-black print:p-0;
}

div.cards > div:nth-child(odd) {
  @apply bg-sky-700 dark:bg-sky-900;
}

div.cards > div > h3 {
  @apply text-3xl font-bold mb-5;
  @apply print:text-2xl print:mb-0 print:mt-5;
}

div.cards > div > p {
  @apply m-0;
}
</style>
