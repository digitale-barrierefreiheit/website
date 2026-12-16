<script setup lang="ts">
/**
 * Call to action that leads to the membership application of the association, a PDF form, and
 * states its format and size.
 */
import CallToActionLink from '~/components/patterns/CallToActionLink.vue'
</script>

<template>
  <CallToActionLink href="/files/mitgliedsantrag.pdf">
    Mitglied werden <span class="file-description">(PDF, 96&nbsp;KB)</span>
  </CallToActionLink>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.file-description {
  @apply font-normal;
}
</style>
