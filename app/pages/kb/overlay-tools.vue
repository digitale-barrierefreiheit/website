<script lang="ts" setup>
/**
 * Article of the knowledge base about overlay tools and why they do not make websites accessible.
 */
import { usePageMetadata } from '~/composables/usePageMetadata'
import BlueBar from '@/components/layout/BlueBar.vue'
import PaleBlueBar from '@/components/layout/PaleBlueBar.vue'

import Heading from '@/components/content/knowledge-base/overlay-tools/Heading.vue'
import WhyNotASolution from '@/components/content/knowledge-base/overlay-tools/WhyNotASolution.vue'
import WhatAffectedSay from '@/components/content/knowledge-base/overlay-tools/WhatAffectedSay.vue'
import WhatABrowserCan from '@/components/content/knowledge-base/overlay-tools/WhatABrowserCan.vue'

usePageMetadata({
  title: 'Overlay-Tools – Digitale Barrierefreiheit e.V.',
  description:
    'Overlay-Tools versprechen Barrierefreiheit per Mausklick. Warum sie keine echte Lösung sind, was Betroffene sagen und was dein Browser längst selbst kann.',
})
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
