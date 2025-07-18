<script lang="ts" setup>
import Intro from '@/components/content/home/IntroComponent.vue'
import WhatDrivesUs from '@/components/content/home/WhatDrivesUsComponent.vue'
import OurVision from '@/components/content/home/OurVisionComponent.vue'

import BlueBar from '@/components/layout/BlueBarComponent.vue'
</script>

<template>
  <Intro />
  <BlueBar>
    <WhatDrivesUs />
  </BlueBar>
  <OurVision />
</template>
