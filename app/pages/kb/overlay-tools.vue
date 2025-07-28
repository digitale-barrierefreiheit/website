<script lang="ts" setup>
import BlueBar from '@/components/layout/BlueBar.vue'

import Heading from '@/components/content/knowledge-base/overlay-tools/Heading.vue'
import WhyNotASolution from '@/components/content/knowledge-base/overlay-tools/WhyNotASolution.vue'
import WhatAffectedSay from '@/components/content/knowledge-base/overlay-tools/WhatAffectedSay.vue'
import WhatABrowserCan from '@/components/content/knowledge-base/overlay-tools/WhatABrowserCan.vue'
</script>

<template>
  <article>
    <Heading />
    <BlueBar>
      <WhyNotASolution />
    </BlueBar>
    <WhatAffectedSay />
    <WhatABrowserCan />
  </article>
</template>
