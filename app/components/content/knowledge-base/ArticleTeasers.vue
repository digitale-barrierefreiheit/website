<script lang="ts" setup>
/**
 * Teasers of the articles of the knowledge base, each in a band of its own whose color and side of
 * the image change from article to article. Every teaser leads to its article wherever it is
 * clicked.
 */
import BlueBar from '~/components/layout/BlueBar.vue'
import PaleBlueBar from '~/components/layout/PaleBlueBar.vue'
import MediaTeaser from '~/components/patterns/MediaTeaser.vue'
import accessibilityImage from '~/assets/images/kb/accessibility/vielfalt.webp'
import overlayToolsImage from '~/assets/images/kb/overlay-tools/overlaysheader.webp'
import providersImage from '~/assets/images/kb/accessibility-providers/anbietervergleich.webp'
</script>

<template>
  <ul class="article-teasers">
    <li class="article-teaser">
      <BlueBar>
        <MediaTeaser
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
        </MediaTeaser>
      </BlueBar>
    </li>
    <li class="article-teaser">
      <MediaTeaser
        :heading-level="2"
        to="/kb/overlay-tools"
        :image="{ src: overlayToolsImage, width: 1536, height: 1024 }"
        image-after-text
      >
        <template #title>Overlay-Tools sind keine L&ouml;sung</template>
        <p>
          Overlay-Tools wirken auf den ersten Blick hilfreich &ndash; doch sie schaffen keine echte
          Barrierefreiheit und k&ouml;nnen bestehende Probleme sogar versch&auml;rfen.
        </p>
      </MediaTeaser>
    </li>
    <li class="article-teaser">
      <PaleBlueBar>
        <MediaTeaser
          :heading-level="2"
          to="/kb/accessibility-providers"
          :image="{ src: providersImage, width: 1398, height: 1024 }"
        >
          <template #title>Anbietervergleich</template>
          <p>
            Wir haben nachgefragt und zeigen, welche Dienstleister wirklich helfen, Barrieren
            abzubauen.
          </p>
        </MediaTeaser>
      </PaleBlueBar>
    </li>
  </ul>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.article-teasers {
  @apply m-0 p-0 list-none;
}

.article-teaser {
  @apply relative m-0;
}
</style>
