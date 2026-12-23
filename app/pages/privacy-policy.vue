<script setup lang="ts">
/**
 * Privacy policy of the website: which personal data the association processes, for which purposes
 * and on which legal basis, which rights the people concerned have and the date of its version.
 */
import { usePageMetadata } from '~/composables/usePageMetadata'
import RunningText from '~/components/layout/RunningText.vue'
import Heading from '~/components/content/privacy-policy/Heading.vue'
import Controller from '~/components/content/privacy-policy/Controller.vue'
import DataProtectionOfficer from '~/components/content/privacy-policy/DataProtectionOfficer.vue'
import WebsiteVisit from '~/components/content/privacy-policy/WebsiteVisit.vue'
import DesignManual from '~/components/content/privacy-policy/DesignManual.vue'
import Contact from '~/components/content/privacy-policy/Contact.vue'
import Membership from '~/components/content/privacy-policy/Membership.vue'
import MemberArea from '~/components/content/privacy-policy/MemberArea.vue'
import Donations from '~/components/content/privacy-policy/Donations.vue'
import ExternalLinks from '~/components/content/privacy-policy/ExternalLinks.vue'
import DataSubjectRights from '~/components/content/privacy-policy/DataSubjectRights.vue'
import RevisionDate from '~/components/content/privacy-policy/RevisionDate.vue'

usePageMetadata({
  title: 'Datenschutzerklärung – Digitale Barrierefreiheit e.V.',
  description:
    'Unsere Datenschutzerklärung: welche Daten beim Besuch der Website, bei Kontakt und Mitgliedschaft verarbeitet werden und welche Rechte du hast.',
})
</script>

<template>
  <article>
    <Heading />
    <RunningText>
      <Controller />
      <DataProtectionOfficer />
      <WebsiteVisit />
      <DesignManual />
      <Contact />
      <Membership />
      <MemberArea />
      <Donations />
      <ExternalLinks />
      <DataSubjectRights />
      <RevisionDate />
    </RunningText>
  </article>
</template>
