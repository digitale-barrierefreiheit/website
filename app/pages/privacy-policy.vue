<script setup lang="ts">
/**
 * Privacy policy of the website: which personal data the association processes, for which purposes
 * and on which legal basis, and which rights the people concerned have.
 */
import { useHead } from '#imports'
import RunningText from '~/components/layout/RunningText.vue'
import Heading from '~/components/content/privacy-policy/Heading.vue'
import Summary from '~/components/content/privacy-policy/Summary.vue'
import Controller from '~/components/content/privacy-policy/Controller.vue'
import DataProtectionOfficer from '~/components/content/privacy-policy/DataProtectionOfficer.vue'
import WebsiteVisit from '~/components/content/privacy-policy/WebsiteVisit.vue'
import Contact from '~/components/content/privacy-policy/Contact.vue'
import Membership from '~/components/content/privacy-policy/Membership.vue'
import MemberArea from '~/components/content/privacy-policy/MemberArea.vue'
import ExternalLinks from '~/components/content/privacy-policy/ExternalLinks.vue'
import DataSubjectRights from '~/components/content/privacy-policy/DataSubjectRights.vue'
import InformationSecurity from '~/components/content/privacy-policy/InformationSecurity.vue'
import Changes from '~/components/content/privacy-policy/Changes.vue'

useHead({ title: 'Datenschutzerklärung – Digitale Barrierefreiheit e.V.' })
</script>

<template>
  <article>
    <Heading />
    <RunningText>
      <Summary />
      <Controller />
      <DataProtectionOfficer />
      <WebsiteVisit />
      <Contact />
      <Membership />
      <MemberArea />
      <ExternalLinks />
      <DataSubjectRights />
      <InformationSecurity />
      <Changes />
    </RunningText>
  </article>
</template>
