<script lang="ts" setup>
/**
 * Header of the article that compares providers of accessibility audits: its title, a lead that
 * sums up what the comparison shows, and an introduction to how the association collected the
 * information, with an invitation to further providers to take part.
 */
import PageHeader from '~/components/layout/PageHeader.vue'
import headerImage from '~/assets/images/kb/accessibility-providers/anbietervergleich.webp'
</script>

<template>
  <PageHeader :image="{ src: headerImage, width: 1398, height: 1024 }">
    <template #title>Anbietervergleich Barrierefreiheit</template>
    <p>
      Wir haben nachgefragt und zeigen, welche Dienstleister wirklich helfen, Barrieren abzubauen.
    </p>
    <template #introduction>
      <p>
        Im Juni 2025 haben wir eine Reihe von Dienstleistern kontaktiert und ihnen einen
        strukturierten Fragenkatalog zum Thema Barrierefreiheitspr&uuml;fung zugesandt. Einige
        Anbieter haben bisher nicht geantwortet &ndash; ihre Einsch&auml;tzungen beruhen daher
        ausschlie&szlig;lich auf &ouml;ffentlich zug&auml;nglichen Informationen auf ihren Websites.
      </p>
      <p>
        Sie bieten selbst Barrierefreiheitspr&uuml;fungen an und m&ouml;chten in unseren Vergleich
        aufgenommen werden? Schreiben Sie uns gern an
        <a href="mailto:verein@digitale-barrierefreiheit.org"
          >verein@digitale-barrierefreiheit.org</a
        >.
      </p>
    </template>
  </PageHeader>
</template>
