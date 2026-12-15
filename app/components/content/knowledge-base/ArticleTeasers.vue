<script lang="ts" setup>
/**
 * Teasers of the articles of the knowledge base, each of which leads to its article.
 */
import Content from '~/components/layout/Content.vue'
import Card from '~/components/patterns/Card.vue'
import CardList from '~/components/patterns/CardList.vue'
import accessibilityImage from '~/assets/images/kb/accessibility/vielfalt.webp'
import overlayToolsImage from '~/assets/images/kb/overlay-tools/overlaysheader.webp'
import providersImage from '~/assets/images/kb/accessibility-providers/anbietervergleich.webp'
</script>

<template>
  <Content class="article-teasers">
    <CardList>
      <Card
        :heading-level="2"
        to="/kb/accessibility"
        :image="{ src: accessibilityImage, width: 1152, height: 768 }"
      >
        <template #title>Barrierefreiheit</template>
        <p>
          Fast jeder st&ouml;&szlig;t bei der Benutzung digitaler Dienste auf Barrieren, sei es
          durch Hindernisse bei der Bedienung, Verst&auml;ndlichkeit der Oberfl&auml;che oder der
          Inhalte. Dabei bietet die digitale Welt vielf&auml;ltige M&ouml;glichkeiten f&uuml;r
          Inklusion und um Barrieren zu vermeiden.
        </p>
      </Card>
      <Card
        :heading-level="2"
        to="/kb/overlay-tools"
        :image="{ src: overlayToolsImage, width: 1536, height: 1024 }"
      >
        <template #title>Overlay-Tools sind keine L&ouml;sung</template>
        <p>
          Overlay-Tools wirken auf den ersten Blick hilfreich - doch sie schaffen keine echte
          Barrierefreiheit und k&ouml;nnen bestehende Probleme sogar versch&auml;rfen.
        </p>
      </Card>
      <Card
        :heading-level="2"
        to="/kb/accessibility-providers"
        :image="{ src: providersImage, width: 1398, height: 1024 }"
      >
        <template #title>Anbietervergleich</template>
        <p>
          Wir haben nachgefragt und zeigen, welche Dienstleister wirklich helfen, Barrieren
          abzubauen.
        </p>
      </Card>
    </CardList>
  </Content>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.article-teasers {
  @apply py-section;
  @apply print:py-0;
}
</style>
