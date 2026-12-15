<script setup lang="ts">
/**
 * Main content of a page, followed by the banner that invites visitors to become a member.
 */
import MembershipBanner from '~/components/content/common/MembershipBanner.vue'

defineSlots<{
  /** Content of the page. */
  default(): unknown
}>()
</script>

<template>
  <main>
    <slot />
  </main>
  <MembershipBanner />
</template>
