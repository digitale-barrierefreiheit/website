<script lang="ts" setup>
import { NuxtLink } from '#components'

import BlueBar from '@/components/layout/BlueBar.vue'
import Content from '@/components/layout/Content.vue'
</script>

<template>
  <div class="header-bar">
    <header>
      <h1>Wissenswertes</h1>
    </header>
  </div>
  <BlueBar>
    <Content class="navsection">
      <img
        src="@/assets/images/kb/1c23884d-5387-400f-b103-d0623ac74b3c.png"
        alt="Ein Rollstuhlfahrer sitzt mit einem Tablet im Rollstuhl. Auf dem Tablet sind verschiedene Symbole, die für Einschr&auml;nkungen stehen. Im Hintergrund sieht man eine Mauer, die durchbrochen wurde. Das Bild soll symbolisch die &Uuml;berwindung von Barrieren darstellen."
      />
      <div>
        <h2>Barrierefreiheit</h2>
        <p>
          Fast jeder st&ouml;&szlig;t bei der Benutzung digitaler Dienste auf Barrieren, sei es
          durch Hindernisse bei der Bedienung, Verst&auml;ndlichkeit der Oberfl&auml;che oder der
          Inhalte. Dabei bietet die digitale Welt vielf&auml;ltige M&ouml;glichkeiten f&uuml;r
          Inklusion und um Barrieren zu vermeiden.
        </p>
        <NuxtLink to="/kb/accessibility">mehr erfahren</NuxtLink>
      </div>
    </Content>
  </BlueBar>
  <Content class="navsection">
    <div>
      <h2>Angebote f&uuml;r Barrierefreiheit</h2>
      <p>
        Es gibt viele Angebote, die Barrierefreiheit versprechen. Doch nicht alle sind nachhaltig
        und effektiv. Wir zeigen, wie Barrieren wirklich &uuml;berwunden werden k&ouml;nnen.
      </p>
      <ul>
        <li>
          <NuxtLink to="/kb/overlay-tools">Overlay-Tools sind keine L&ouml;sung</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/kb/accessibility-providers">Anbietervergleich</NuxtLink>
        </li>
      </ul>
    </div>
    <img
      src="@/assets/images/kb/d5aee542-ae81-47f4-9be5-30129242751d.png"
      alt="Verschiedene Werkzeuge liegen neben einem Tablet, auf dem Werkzeugsymbole gezeigt werden. Das Bild stet symbolisch für hilfreiche Werkzeuge."
    />
  </Content>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.header-bar {
  @apply bg-[#1a1b1d];
}

header {
  @apply screen-centered min-h-70 bg-[url('@/assets/images/kb/professor.png')] bg-contain bg-right bg-no-repeat text-white;
  @apply print:min-h-0 print:text-black;
}

h1 {
  @apply px-9 py-15 text-3xl sm:text-6xl lg:text-8xl;
  @apply print:p-0 print:text-6xl;
}

.navsection {
  @apply grid grid-cols-1 md:grid-cols-3 gap-10 py-10 align-middle items-center;
  @apply print:block print:p-0;
}

.navsection img {
  @apply max-h-3/4;
  @apply print:hidden;
}

.navsection > div {
  @apply md:col-span-2;
}

.navsection h2 {
  @apply py-10 text-3xl sm:text-6xl leading-normal font-bold;
  @apply print:py-5 print:text-4xl;
}

.navsection p {
  @apply mb-10;
  @apply print:mb-5;
}

.navsection ul {
  @apply list-none ml-0;
  @apply print:list-disc;
}

.blue-bar .navsection a {
  @apply text-sky-200 hover:text-sky-100 font-semibold;
}

section {
  @apply screen-centered px-9;
}

nav a {
  @apply underline;
}
</style>
