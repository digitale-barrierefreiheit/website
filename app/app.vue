<script lang="ts" setup>
/**
 * Root component of the website, which shows the current page in its layout and lets screen
 * readers announce the title of every page that a link loads without a full page load.
 */
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
