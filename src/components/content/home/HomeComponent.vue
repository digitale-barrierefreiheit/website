<script lang="ts" setup>
import BlueBar from '@/components/layout/BlueBarComponent.vue'
import ContentWithRightAside from '@/components/layout/ContentWithRightAsideComponent.vue'
import Content from '@/components/layout/ContentComponent.vue'
</script>

<template>
  <section class="intro">
    <header>
      <h1 aria-describedby="intro-subtitle">Wir geben digitaler Inklusion eine Stimme</h1>
      <p id="intro-subtitle" class="subtitle">Inklusion beginnt online</p>
    </header>
  </section>
  <BlueBar>
    <ContentWithRightAside class="what-drives-us">
      <header>
        <h2>Unser Antrieb</h2>
        <strong>
          Wir setzen uns ein f&uuml;r Verst&auml;ndlichkeit, Zug&auml;nglichkeit und echte digitale
          Inklusion.
        </strong>
      </header>
      <p>
        <em>Digitale Barrierefreiheit&nbsp;e.V.</em> setzt sich mit voller &Uuml;berzeugung
        daf&uuml;r ein, dass alle Menschen Zugang zur digitalen Welt erhalten: unabh&auml;ngig von
        k&ouml;rperlichen, kognitiven oder technischen Einschr&auml;nkungen.
      </p>
      <p>
        Unsere Vision ist eine Gesellschaft, in der niemand an digitalen Barrieren scheitert. Wir
        k&auml;mpfen f&uuml;r Verst&auml;ndlichkeit, Zug&auml;nglichkeit und Inklusion &uuml;berall
        dort, wo digitale Angebote zum Alltag geh&ouml;ren: in Beh&ouml;rden, Unternehmen, Bildung,
        Kultur und Kommunikation.
      </p>
      <p>
        Gegr&uuml;ndet im Januar 2025, bereiten wir aktuell die ersten Projekte und Aktionen vor.
        Hier entsteht eine Plattform f&uuml;r Austausch, Aufkl&auml;rung und Ver&auml;nderung. Offen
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
  </BlueBar>
  <Content class="our-vision">
    <header>
      <h2>Vision</h2>
      <strong
        >Teilhabe darf nicht an einem Bildschirm scheitern.<br />
        Unsere Vision ist eine digitale Welt ohne Barrieren.</strong
      >
    </header>
    <dl>
      <div>
        <dt>Aufkl&auml;ren</dt>
        <dd>
          Wir schaffen Bewusstsein f&uuml;r digitale Barrieren: durch Veranstaltungen, Publikationen
          und &ouml;ffentlichkeitswirksame Aktionen.
        </dd>
      </div>
      <div>
        <dt>Vernetzen</dt>
        <dd>
          Wir bringen Menschen und Organisationen zusammen, die sich f&uuml;r digitale Inklusion
          einsetzen. Interdisziplin&auml;r und praxisnah.
        </dd>
      </div>
      <div>
        <dt>Beraten</dt>
        <dd>
          Wir unterst&uuml;tzen Verwaltungen, Bildungseinrichtungen und Initiativen auf ihrem Weg zu
          mehr Barrierefreiheit. Unabh&auml;ngig und gemeinn&uuml;tzig.
        </dd>
      </div>
      <div>
        <dt>Ver&auml;ndern</dt>
        <dd>
          Wir machen Barrierefreiheit zum Thema, wo sie bisher &uuml;bersehen wurde. Mit Haltung,
          Know-How und gesellschaftlichem Anspruch.
        </dd>
      </div>
    </dl>
  </Content>
</template>

<style scroped>
@reference "../../../assets/main.css";

.intro {
  @apply -mt-30 pt-30 min-h-300 bg-[url('@/assets/images/home/keyvisual.webp')] dark:bg-[url('@/assets/images/home/keyvisual-dark.webp')] bg-cover bg-center bg-no-repeat;
}

.intro header {
  @apply screen-centered flex flex-col-reverse gap-4 pl-9 pt-9;
}

.intro header h1 {
  @apply text-8xl font-bold leading-relaxed text-sky-800;
  @apply dark:text-white dark:[text-shadow:-3px_-3px_0_#000,3px_-3px_0_#000,-3px_3px_0_#000,3px_3px_0_#000];
}

.intro header .subtitle {
  @apply text-2xl font-bold text-sky-800;
  @apply dark:text-white;
}

.what-drives-us {
  @apply py-25;
}

.what-drives-us header h2 {
  @apply text-6xl font-bold my-5;
}

.what-drives-us header strong {
  @apply text-2xl font-bold my-5;
}

.what-drives-us .content p {
  @apply my-5 leading-loose;
}

.what-drives-us .content em {
  @apply font-bold not-italic;
}

.what-drives-us aside {
  @apply content-center justify-center align-middle p-5;
}

.our-vision {
  @apply py-25;
}

.our-vision header {
  @apply flex flex-wrap gap-10;
}

.our-vision header h2 {
  @apply flex-shrink-0 self-start text-6xl font-bold my-5;
}

.our-vision header strong {
  @apply block ml-auto self-end text-2xl font-bold my-5;
}

.our-vision dl {
  @apply flex flex-wrap gap-0;
}

.our-vision dl > div {
  @apply p-9 bg-sky-900 text-white m-0;
  @apply sm:max-w-1/2 md:max-w-1/3 lg:max-w-1/4;
  @apply sm:border-b-1 sm:border-b-white md:border-b-0;
}

.our-vision dl > div:nth-child(odd) {
  @apply bg-sky-700;
}

.our-vision dl > div > dt {
  @apply text-3xl font-bold mb-5;
}
.our-vision dl > div > dd {
  @apply m-0;
}
</style>
