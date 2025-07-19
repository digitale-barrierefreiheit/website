<script setup lang="ts">
import { RouterView } from 'vue-router'

import MembershipBanner from '@/components/content/common/MembershipBannerComponent.vue'
</script>

<template>
  <div class="main-container">
    <main>
      <RouterView />
    </main>
    <MembershipBanner />
  </div>
</template>
