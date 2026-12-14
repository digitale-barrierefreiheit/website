<script setup lang="ts">
/**
 * Links to the profiles of the association on social media. Each link shows the logo of the social
 * network as decoration in front of its name. The logos of LinkedIn and YouTube are the official
 * artwork in their brand colors from their brand resources (https://brand.linkedin.com/downloads,
 * https://brand.youtube/youtube-icon). The logo of X, which exists only in black and white, is the
 * copy of the logo on x.com from Simple Icons (https://simpleicons.org, CC0 1.0).
 */
import linkedInLogo from '~/assets/images/linkedin-logo_blue.png'
import xLogo from '~/assets/images/x-logo_white.svg'
import youTubeLogo from '~/assets/images/youtube-logo_red.png'
</script>

<template>
  <section class="social-media-links">
    <h2>Social Media</h2>
    <ul>
      <li>
        <a href="https://www.linkedin.com/company/106322536/">
          <img :src="linkedInLogo" alt="" width="28" height="24" loading="lazy" decoding="async" />
          LinkedIn
        </a>
      </li>
      <li>
        <a href="https://x.com/dbf_ev">
          <img
            class="x-logo"
            :src="xLogo"
            alt=""
            width="24"
            height="24"
            loading="lazy"
            decoding="async"
          />
          X (ehemals Twitter)
        </a>
      </li>
      <li>
        <a href="https://www.youtube.com/@digitale-barrierefreiheit">
          <img :src="youTubeLogo" alt="" width="34" height="24" loading="lazy" decoding="async" />
          YouTube
        </a>
      </li>
    </ul>
  </section>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.social-media-links h2 {
  @apply text-base font-bold;
}

.social-media-links ul {
  @apply flex flex-wrap gap-x-6 gap-y-2 mt-2;
}

.social-media-links a {
  @apply inline-flex items-center gap-3 min-h-11 px-1 rounded-sm text-base text-white;
  @apply hover:decoration-2;
  @apply focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white;
}

.social-media-links img {
  @apply h-6 w-9 object-contain;
}

.social-media-links .x-logo {
  @apply forced-colors:not-dark:invert;
}
</style>
