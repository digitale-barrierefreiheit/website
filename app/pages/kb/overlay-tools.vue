<script lang="ts" setup>
/**
 * Article of the knowledge base about overlay tools and why they do not make websites accessible.
 */
import { useHead } from '#imports'
import BlueBar from '@/components/layout/BlueBar.vue'
import PaleBlueBar from '@/components/layout/PaleBlueBar.vue'

import Heading from '@/components/content/knowledge-base/overlay-tools/Heading.vue'
import WhyNotASolution from '@/components/content/knowledge-base/overlay-tools/WhyNotASolution.vue'
import WhatAffectedSay from '@/components/content/knowledge-base/overlay-tools/WhatAffectedSay.vue'
import WhatABrowserCan from '@/components/content/knowledge-base/overlay-tools/WhatABrowserCan.vue'

useHead({ title: 'Overlay-Tools – Digitale Barrierefreiheit e.V.' })
</script>

<template>
  <article>
    <Heading />
    <BlueBar>
      <WhyNotASolution />
    </BlueBar>
    <PaleBlueBar>
      <WhatAffectedSay />
    </PaleBlueBar>
    <WhatABrowserCan />
  </article>
</template>
