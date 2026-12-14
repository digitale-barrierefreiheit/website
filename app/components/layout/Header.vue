<script lang="ts" setup>
/**
 * Header of every page with the logo of the association and the primary navigation.
 */
import PrimaryNavigation from '~/components/layout/PrimaryNavigation.vue'
import SiteLogo from '~/components/layout/SiteLogo.vue'
</script>

<template>
  <header class="site-header">
    <div class="site-header-bar">
      <div class="site-header-logo" itemtype="https://schema.org/Organization" itemscope>
        <SiteLogo />
      </div>
      <PrimaryNavigation />
    </div>
  </header>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.site-header {
  @apply block bg-white dark:bg-gray-900 print:bg-transparent;
}

.site-header-bar {
  @apply relative z-10 screen-centered flex flex-wrap items-center gap-x-3 px-5;
  @apply min-h-30;
}

.site-header-logo {
  @apply flex flex-1 items-center min-w-0 p-4;
}
</style>
