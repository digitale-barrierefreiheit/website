<script setup lang="ts">
/**
 * Links to the mobile app of the association in Apple's App Store and in Google Play, each shown as
 * the official German badge of the app store: from the App Store Marketing Tools
 * (https://toolbox.marketingtools.apple.com/app-store/) and from Google Play
 * (https://play.google.com/intl/en_us/badges/). As their guidelines require, the App Store badge
 * comes first and the Google Play badge is not smaller.
 */
import appStoreBadge from '~/assets/images/app-store-badge_de.svg'
import googlePlayBadge from '~/assets/images/google-play-badge_de.png'
</script>

<template>
  <section class="mobile-app-links">
    <h2>Unsere App</h2>
    <ul>
      <li>
        <a href="https://apps.apple.com/us/app/digitale-barrierefreiheit/id6839176255">
          <img
            :src="appStoreBadge"
            alt="Laden im App Store"
            width="144"
            height="48"
            loading="lazy"
            decoding="async"
          />
        </a>
      </li>
      <li>
        <a
          href="https://play.google.com/store/apps/details?id=org.digitale_barrierefreiheit.mobile.app&amp;hl=de&amp;gl=DE"
        >
          <img
            :src="googlePlayBadge"
            alt="Jetzt bei Google Play"
            width="162"
            height="48"
            loading="lazy"
            decoding="async"
          />
        </a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.mobile-app-links h2 {
  @apply text-base font-bold;
}

.mobile-app-links ul {
  @apply flex flex-wrap gap-4 mt-2;
}

.mobile-app-links a {
  @apply block rounded-lg;
  @apply focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white;
}

.mobile-app-links img {
  @apply block h-12 w-auto;
}
</style>
