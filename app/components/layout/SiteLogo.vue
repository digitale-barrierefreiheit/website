<script setup lang="ts">
/**
 * Logo of the association with its name, linking to the home page. Its text alternative names both
 * the logo and the destination of the link. It shows the variant for the current color scheme on
 * screen and always the light variant in print.
 */
import { NuxtLink } from '#components'
import siteLogoDark from '~/assets/images/site-logo_dark.svg'
import siteLogoLight from '~/assets/images/site-logo_light.svg'
</script>

<template>
  <NuxtLink to="/" class="site-logo" rel="home">
    <picture>
      <source :srcset="siteLogoDark" media="screen and (prefers-color-scheme: dark)" />
      <img
        :src="siteLogoLight"
        alt="Logo des Vereins Digitale Barrierefreiheit e.V. &ndash; Link zur Startseite"
        width="200"
        height="45"
        decoding="async"
        fetchpriority="high"
      />
    </picture>
  </NuxtLink>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.site-logo img {
  @apply block w-50 max-w-full h-auto;
}
</style>
