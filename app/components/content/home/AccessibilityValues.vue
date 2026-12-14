<script lang="ts" setup>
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
  @apply pt-5 pb-20 md:flex-col lg:flex-row;
  @apply print:m-0 print:mt-15 print:p-0 print:px-9;
}

header h2 {
  @apply text-3xl sm:text-6xl font-bold mb-10;
  @apply print:text-4xl print:mb-5;
}

aside {
  @apply lg:min-w-1/2 grid grid-cols-2 grid-rows-2 gap-5;
}

aside p {
  @apply block font-semibold border-b-1 border-b-sky-800 dark:border-b-white;
}

aside p em {
  @apply block text-3xl font-bold text-sky-800 dark:text-sky-300 text-nowrap;
}

aside p em abbr {
  @apply font-bold no-underline;
}

.accessibility-images {
  @apply grid grid-cols-3 grid-rows-1 gap-5 my-10;
  @apply print:hidden;
}

.accessibility-images img {
  @apply w-full h-auto object-cover;
}
</style>
