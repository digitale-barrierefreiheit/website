<script lang="ts" setup>
/**
 * Home page: introduces the association with its motivation, vision and values.
 */
import { useHead } from '#imports'
import Intro from '~/components/content/home/Intro.vue'
import WhatDrivesUs from '~/components/content/home/WhatDrivesUs.vue'
import OurVision from '~/components/content/home/OurVision.vue'
import AccessibilityValues from '~/components/content/home/AccessibilityValues.vue'

import BlueBar from '~/components/layout/BlueBar.vue'
import PaleBlueBar from '~/components/layout/PaleBlueBar.vue'

useHead({ title: 'Digitale Barrierefreiheit e.V. – Wir geben digitaler Inklusion eine Stimme' })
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
