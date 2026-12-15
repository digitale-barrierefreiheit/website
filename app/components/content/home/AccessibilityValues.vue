<script lang="ts" setup>
/**
 * Section of the home page on why accessibility pays off, with key figures, which stand out as
 * large numbers above a short bar in the colors of the logo, and pictures of people who use digital
 * offers.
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
    <template #aside>
      <div class="key-figures">
        <p>
          <em>10<span class="decimal-point"></span>670</em>
          kommunale Websites sind nicht barrierefrei.
        </p>
        <p>
          <em>8 <abbr title="Millionen">Mio.</abbr></em>
          Menschen in Deutschland leben mit einer Behinderung.
        </p>
        <p>
          <em>16&#x202F;%</em>
          der Bev&ouml;lkerung sto&szlig;en auf digitale Barrieren beim Amt.
        </p>
        <p>
          <em>+38&#x202F;%</em>
          Umsatzplus bei barrierefreien Onlineshops.
        </p>
      </div>
    </template>
  </ContentWithRightAside>
  <ClientOnly>
    <Content class="accessibility-images">
      <img
        src="@/assets/images/home/downsyndrome.webp"
        width="1920"
        height="1280"
        alt="Junge an einem Tablet."
      />
      <img
        src="@/assets/images/home/braille.webp"
        width="1152"
        height="768"
        alt="Eine Hand, die Braille abtastet."
      />
      <img
        src="@/assets/images/home/motorik.webp"
        width="1152"
        height="768"
        alt="Ein Rollstuhlfahrer an einem Laptop."
      />
    </Content>
  </ClientOnly>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.accessibility-values {
  @apply py-section md:flex-col lg:flex-row;
  @apply print:m-0 print:p-0;
}

header h2 {
  @apply mb-10;
  @apply print:mb-5;
}

.key-figures {
  @apply lg:min-w-1/2 grid grid-cols-1 sm:grid-cols-2 content-start gap-x-8 gap-y-10;
}

.key-figures p {
  @apply block m-0 font-semibold;
}

.key-figures p em {
  @apply block text-4xl sm:text-5xl lg:text-6xl leading-none font-extrabold not-italic;
  @apply text-brand-navy dark:text-brand-blue-light text-nowrap;
}

.key-figures p em::after {
  @apply block w-14 h-1.5 mt-4 mb-3 bg-linear-to-r from-brand-blue to-brand-yellow;
  @apply dark:from-brand-blue-light;
  @apply print:hidden;
  content: '';
}

.key-figures p em abbr {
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
