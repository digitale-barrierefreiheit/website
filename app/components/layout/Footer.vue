<script setup lang="ts">
/**
 * Footer of every page: the channels of the association, such as its app and its social media
 * profiles, above its provider identification.
 */
import MobileAppLinks from '~/components/layout/MobileAppLinks.vue'
import SocialMediaLinks from '~/components/layout/SocialMediaLinks.vue'
</script>

<template>
  <footer>
    <div class="channels">
      <MobileAppLinks />
      <SocialMediaLinks />
    </div>
    <div>
      <div>
        <address>
          <p>
            <strong> Digitale Barrierefreiheit e.V. </strong><br />
            Postfach 4104<br />
            D-90021 N&uuml;rnberg
          </p>
          <p>
            E-Mail:
            <a href="mailto:verein@digitale-barrierefreiheit.org">
              verein@digitale-barrierefreiheit.org
            </a>
          </p>
          <p>
            Telefon:
            <a href="tel:+4991147794240"> 0911 477 94 24 - 0 </a><br />
            <small>(Freitags von 12 - 16 Uhr)</small>
          </p>
        </address>
      </div>
      <div id="registerinfo">
        <p>
          eingetragen im <strong>Vereinsregister</strong> des<br />
          Amtsgericht Nürnberg
        </p>
        <p class="mt-2"><strong>Registernummer:</strong> VR 203143<br /></p>
      </div>
      <div>
        <p><strong>Sitz:</strong> N&uuml;rnberg</p>
        <p class="mt-2">
          <strong>Vertretungsberechtigte Vorst&auml;nde:</strong>
        </p>
        <ul class="my-2">
          <li>Herr Thomas Emanuell Josef Worm</li>
          <li>Herr Markus Wilfinger</li>
        </ul>
      </div>
    </div>
  </footer>
</template>

<style scoped>
@reference "../../assets/css/main.css";

footer {
  @apply bg-gray-900 text-white text-xs;
  @apply print:hidden;
}

footer > div {
  @apply container screen-centered px-9 flex flex-wrap;
}

footer > div > * {
  @apply m-3;
}

footer > .channels {
  @apply py-3 gap-x-12 border-b border-gray-700;
}

footer a {
  @apply text-white;
}
</style>
