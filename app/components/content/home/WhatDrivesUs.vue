<script lang="ts" setup>
import ContentWithRightAside from '~/components/layout/ContentWithRightAside.vue'
</script>

<template>
  <ContentWithRightAside class="what-drives-us">
    <header>
      <h2>Unser Antrieb</h2>
      <strong>
        Wir setzen uns ein f&uuml;r Verst&auml;ndlichkeit, Zug&auml;nglichkeit und echte digitale
        Inklusion.
      </strong>
    </header>
    <p>
      <em>Digitale Barrierefreiheit&nbsp;e.V.</em> setzt sich mit voller &Uuml;berzeugung daf&uuml;r
      ein, dass alle Menschen Zugang zur digitalen Welt erhalten: unabh&auml;ngig von
      k&ouml;rperlichen, kognitiven oder technischen Einschr&auml;nkungen.
    </p>
    <p>
      Unsere Vision ist eine Gesellschaft, in der niemand an digitalen Barrieren scheitert. Wir
      k&auml;mpfen f&uuml;r Verst&auml;ndlichkeit, Zug&auml;nglichkeit und Inklusion &uuml;berall
      dort, wo digitale Angebote zum Alltag geh&ouml;ren: in Beh&ouml;rden, Unternehmen, Bildung,
      Kultur und Kommunikation.
    </p>
    <p>
      Gegr&uuml;ndet im Januar 2025, bereiten wir aktuell die ersten Projekte und Aktionen vor. Hier
      entsteht eine Plattform f&uuml;r Austausch, Aufkl&auml;rung und Ver&auml;nderung. Offen
      f&uuml;r alle, die sich f&uuml;r eine faire, inklusive digitale Zukunft einsetzen
      m&ouml;chten.
    </p>
    <aside>
      <img
        src="@/assets/images/home/inklusion.webp"
        alt="Symbolbild: Zwei Hände umfassen bunte Spielsteine, die Menschen symbolisieren."
      />
    </aside>
  </ContentWithRightAside>
</template>

<style scroped>
@reference "../../../assets/css/main.css";

.what-drives-us {
  @apply py-25;
  @apply print:p-0;
}

.what-drives-us header h2 {
  @apply text-3xl sm:text-6xl font-bold my-5;
  @apply print:text-4xl;
}

.what-drives-us header strong {
  @apply text-2xl font-bold my-5;
  @apply print:text-lg;
}

.what-drives-us .content p {
  @apply my-5 leading-loose;
}

.what-drives-us .content em {
  @apply font-bold not-italic;
}

.what-drives-us aside {
  @apply content-center justify-center align-middle p-5;
  @apply print:hidden;
}
</style>
