<script lang="ts" setup>
import Intro from '~/components/content/home/Intro.vue'
import WhatDrivesUs from '~/components/content/home/WhatDrivesUs.vue'
import OurVision from '~/components/content/home/OurVision.vue'
import AccessibilityValues from '~/components/content/home/AccessibilityValues.vue'

import BlueBar from '~/components/layout/BlueBar.vue'
</script>

<template>
  <Intro />
  <BlueBar>
    <WhatDrivesUs />
  </BlueBar>
  <OurVision />
  <AccessibilityValues />
</template>
