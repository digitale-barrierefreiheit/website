<script lang="ts" setup>
import Content from '~/components/layout/Content.vue'
</script>

<template>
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
@reference "../../../assets/css/main.css";

.our-vision {
  @apply py-25;
  @apply print:p-0;
}

.our-vision header {
  @apply flex flex-wrap gap-10;
  @apply print:block;
}

.our-vision header h2 {
  @apply flex-shrink-0 self-start text-6xl font-bold my-5;
  @apply print:text-4xl;
}

.our-vision header strong {
  @apply block ml-auto self-end text-2xl font-bold my-5;
  @apply print:text-lg;
}

.our-vision dl {
  @apply flex flex-wrap gap-0;
  @apply print:block;
}

.our-vision dl > div {
  @apply p-9 bg-sky-900 dark:bg-sky-950 text-white m-0;
  @apply sm:max-w-1/2 md:max-w-1/3 lg:max-w-1/4;
  @apply sm:border-b-1 sm:border-b-white md:border-b-0;
  @apply print:max-w-full print:w-auto print:border-0 print:text-black print:p-0 print:pt-5 print:bg-transparent;
}

.our-vision dl > div:nth-child(odd) {
  @apply bg-sky-700 dark:bg-sky-900;
  @apply print:bg-transparent;
}

.our-vision dl > div > dt {
  @apply text-3xl font-bold mb-5;
  @apply print:text-2xl print:m-0;
}
.our-vision dl > div > dd {
  @apply m-0;
}
</style>
