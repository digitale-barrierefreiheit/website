<script lang="ts" setup>
import Content from '@/components/layout/Content.vue'
</script>

<template>
  <div class="header-image"></div>
  <Content>
    <header>
      <h1>Anbietervergleich Barrierefreiheit</h1>
    </header>
    <div class="right-aligned">
      <p>
        <strong
          >Wir haben nachgefragt und zeigen, welche Dienstleister wirklich helfen, Barrieren
          abzubauen.</strong
        >
      </p>
      <p>
        Im Juni 2025 haben wir eine Reihe von Dienstleistern kontaktiert und ihnen einen
        strukturierten Fragenkatalog zum Thema Barrierefreiheitspr&uuml;fung zugesandt. Einige
        Anbieter haben bisher nicht geantwortet - ihre Einsch&auml;tzungen beruhen daher
        ausschlie&szlig;lich auf &ouml;ffentlich zug&auml;nglichen Informationen auf ihren Websites.
      </p>
      <p class="call-to-action">
        Sie bieten selbst Barrierefreiheitspr&uuml;fungen an und m&ouml;chten in unseren Vergleich
        aufgenommen werden? Schreiben Sie uns gern an
        <a href="mailto:verein@digitale-barrierefreiheit.org"
          >verein@digitale-barrierefreiheit.org</a
        >.
      </p>
    </div>
  </Content>
</template>

<style scoped>
@reference '../../../../assets/css/main.css';

.header-image {
  @apply bg-[#028685] bg-auto bg-no-repeat bg-center;
  @apply block min-h-100 sm:min-h-110 md:min-h-120 lg:min-h-130 xl:min-h-140 2xl:min-h-150 bg-size-[auto_175%];
  @apply print:hidden print:min-h-auto print:h-auto print:bg-transparent;
  background-image: url('@/assets/images/kb/accessibility-providers/anbietervergleich.webp');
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
