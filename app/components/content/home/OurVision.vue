<script lang="ts" setup>
/**
 * Vision of the association on the home page and the four ways in which it pursues it.
 */
import Content from '~/components/layout/Content.vue'
import Card from '~/components/patterns/Card.vue'
import CardList from '~/components/patterns/CardList.vue'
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
    <CardList joined>
      <Card :heading-level="3">
        <template #title>Aufkl&auml;ren</template>
        <p>
          Wir schaffen Bewusstsein f&uuml;r digitale Barrieren: durch Veranstaltungen, Publikationen
          und &ouml;ffentlichkeitswirksame Aktionen.
        </p>
      </Card>
      <Card :heading-level="3">
        <template #title>Vernetzen</template>
        <p>
          Wir bringen Menschen und Organisationen zusammen, die sich f&uuml;r digitale Inklusion
          einsetzen. Interdisziplin&auml;r und praxisnah.
        </p>
      </Card>
      <Card :heading-level="3">
        <template #title>Beraten</template>
        <p>
          Wir unterst&uuml;tzen Verwaltungen, Bildungseinrichtungen und Initiativen auf ihrem Weg zu
          mehr Barrierefreiheit. Unabh&auml;ngig und gemeinn&uuml;tzig.
        </p>
      </Card>
      <Card :heading-level="3">
        <template #title>Ver&auml;ndern</template>
        <p>
          Wir machen Barrierefreiheit zum Thema, wo sie bisher &uuml;bersehen wurde. Mit Haltung,
          Know-How und gesellschaftlichem Anspruch.
        </p>
      </Card>
    </CardList>
  </Content>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.our-vision {
  @apply py-section;
  @apply print:p-0;
}

.our-vision header {
  @apply flex flex-wrap gap-x-10 mb-4;
  @apply print:block;
}

.our-vision header h2 {
  @apply flex-shrink-0 self-start my-5;
}

.our-vision header strong {
  @apply block ml-auto self-end my-5 text-lg sm:text-xl font-semibold;
}
</style>
