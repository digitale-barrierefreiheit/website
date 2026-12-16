<script lang="ts" setup>
/**
 * Home page: introduces the association with its motivation, vision and values.
 */
import { usePageMetadata } from '~/composables/usePageMetadata'
import { useStructuredData } from '~/composables/useStructuredData'
import { createOrganization, createWebSite } from '~/structured-data'
import logo from '~/assets/images/logo_light.svg'
import Intro from '~/components/content/home/Intro.vue'
import WhatDrivesUs from '~/components/content/home/WhatDrivesUs.vue'
import OurVision from '~/components/content/home/OurVision.vue'
import AccessibilityValues from '~/components/content/home/AccessibilityValues.vue'

import BlueBar from '~/components/layout/BlueBar.vue'
import PaleBlueBar from '~/components/layout/PaleBlueBar.vue'

usePageMetadata({
  title: 'Digitale Barrierefreiheit e.V. – Wir geben digitaler Inklusion eine Stimme',
  description:
    'Digitale Barrierefreiheit e.V. aus Nürnberg setzt sich für digitale Inklusion ein: Wir klären auf, vernetzen und beraten zu digitaler Barrierefreiheit.',
})
useStructuredData([createOrganization(logo), createWebSite()])
</script>

<template>
  <div>
    <Intro />
    <BlueBar>
      <WhatDrivesUs />
    </BlueBar>
    <OurVision />
    <PaleBlueBar>
      <AccessibilityValues />
    </PaleBlueBar>
  </div>
</template>
