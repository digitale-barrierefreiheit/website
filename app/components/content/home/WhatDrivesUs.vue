<script lang="ts" setup>
/**
 * Section of the home page on what drives the association and what it stands for.
 */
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
    <template #aside>
      <div class="what-drives-us-image">
        <img
          src="@/assets/images/home/inklusion.webp"
          width="768"
          height="1024"
          alt="Symbolbild: Zwei H&auml;nde umfassen bunte Spielsteine, die Menschen symbolisieren."
        />
      </div>
    </template>
  </ContentWithRightAside>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.what-drives-us {
  @apply py-section;
  @apply print:p-0;
}

.what-drives-us header h2 {
  @apply my-5;
}

.what-drives-us header strong {
  @apply block my-5 text-lg sm:text-xl font-semibold;
}

.what-drives-us p {
  @apply max-w-reading;
}

.what-drives-us .content em {
  @apply font-bold not-italic;
}

.what-drives-us-image {
  @apply content-center justify-center align-middle p-5;
  @apply print:hidden;
}
</style>
