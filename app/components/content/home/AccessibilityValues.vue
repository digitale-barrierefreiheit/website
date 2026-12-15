<script lang="ts" setup>
/**
 * Section of the home page on why accessibility pays off, with key figures and pictures of people
 * who use digital offers.
 */
import { ClientOnly } from '#components'

import ContentWithRightAside from '~/components/layout/ContentWithRightAside.vue'
import Content from '@/components/layout/Content.vue'
</script>

<template>
  <ContentWithRightAside class="accessibility-values">
    <header>
      <h2>Barrierefreiheit lohnt sich</h2>
    </header>
    <p>
      Digitale Inklusion ist mehr als ein soziales Anliegen. Sie ist wirtschaftlich sinnvoll.
      Studien zeigen: Barrierefreiheit erh&ouml;ht Reichweite, verbessert Nutzererlebnisse und
      steigert nachweislich Umsatz und Conversion. Wer Barrieren abbaut, gewinnt Kunden und
      Zukunftsf&auml;higkeit.
    </p>
    <aside>
      <p>
        <em>10<span class="decimal-point"></span>670</em>
        Kommunale Websites sind nicht barrierefrei.
      </p>
      <p>
        <em>8 <abbr title="Millionen">Mio.</abbr></em>
        Menschen in Deutschland leben mit einer Behinderung.
      </p>
      <p>
        <em>16%</em>
        der Bev&ouml;lkerung sto&szlig;en auf digitale Barrieren beim Amt.
      </p>
      <p>
        <em>+38%</em>
        Umsatzplus bei barrierefreien Onlineshops.
      </p>
    </aside>
  </ContentWithRightAside>
  <ClientOnly>
    <Content class="accessibility-images">
      <img src="@/assets/images/home/downsyndrome.webp" alt="Junge an einem Tablet." />
      <img src="@/assets/images/home/braille.webp" alt="Eine Hand, die Braille abtastet." />
      <img src="@/assets/images/home/motorik.webp" alt="Ein Rollstuhlfahrer an einem Laptop." />
    </Content>
  </ClientOnly>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.accessibility-values {
  @apply pb-section md:flex-col lg:flex-row;
  @apply print:m-0 print:p-0;
}

header h2 {
  @apply mb-10;
  @apply print:mb-5;
}

aside {
  @apply lg:min-w-1/2 grid grid-cols-2 grid-rows-2 gap-5;
}

aside p {
  @apply block font-semibold border-b-1 border-b-brand-blue dark:border-b-brand-blue-light;
}

aside p em {
  @apply block text-3xl font-bold text-brand-blue-dark dark:text-brand-blue-light text-nowrap;
}

aside p em abbr {
  @apply font-bold no-underline;
}

.accessibility-images {
  @apply grid grid-cols-3 grid-rows-1 gap-5 mb-section;
  @apply print:hidden;
}

.accessibility-images img {
  @apply w-full h-auto object-cover;
}
</style>
