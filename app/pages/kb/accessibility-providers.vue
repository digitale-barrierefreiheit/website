<script lang="ts" setup>
import BlueBar from '@/components/layout/BlueBar.vue'

import Heading from '@/components/content/knowledge-base/accessibility-providers/Heading.vue'
import StepsToAccessibility from '@/components/content/knowledge-base/accessibility-providers/StepsToAccessibility.vue'
import WhoChecks from '@/components/content/knowledge-base/accessibility-providers/WhoChecks.vue'
</script>

<template>
  <article>
    <Heading />
    <BlueBar>
      <StepsToAccessibility />
    </BlueBar>
    <WhoChecks />
  </article>
</template>
