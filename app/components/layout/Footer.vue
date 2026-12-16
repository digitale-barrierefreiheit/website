<script setup lang="ts">
/**
 * Footer of every page: the channels of the association, such as its app and its social media
 * profiles, above its provider identification, separated by a line from blue to yellow, and below
 * them the navigation to the legal information and the service pages. Print keeps the provider
 * identification and leaves out the channels and the navigation.
 */
import LegalNavigation from '~/components/layout/LegalNavigation.vue'
import MobileAppLinks from '~/components/layout/MobileAppLinks.vue'
import SocialMediaLinks from '~/components/layout/SocialMediaLinks.vue'
</script>

<template>
  <footer>
    <div class="channels">
      <MobileAppLinks />
      <SocialMediaLinks />
    </div>
    <div class="provider-identification">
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
          Amtsgerichts N&uuml;rnberg
        </p>
        <p><strong>Registernummer:</strong> VR 203143<br /></p>
      </div>
      <div>
        <p><strong>Sitz:</strong> N&uuml;rnberg</p>
        <p>
          <strong>Vertretungsberechtigte Vorst&auml;nde:</strong>
        </p>
        <ul>
          <li>Herr Thomas Emanuell Josef Worm</li>
          <li>Herr Markus Wilfinger</li>
        </ul>
      </div>
    </div>
    <div class="service">
      <LegalNavigation />
    </div>
  </footer>
</template>

<style scoped>
@reference "../../assets/css/main.css";

footer {
  @apply bg-brand-anthracite text-white;
  @apply print:mt-8 print:border-t print:border-black print:bg-transparent print:text-black;
  --color-link: var(--color-white);
  --color-link-hover: var(--color-white);

  @variant print {
    --color-link: currentColor;
    --color-link-hover: currentColor;
  }
}

footer > div {
  @apply screen-centered px-gutter py-8 flex flex-wrap gap-x-12 gap-y-6;
  @apply print:block print:px-0 print:py-4;
}

footer > .channels {
  @apply border-b-2;
  @apply print:hidden;
  border-image: linear-gradient(to right, var(--color-brand-blue-light), var(--color-brand-yellow))
    1;
}

footer > .service {
  @apply pt-0;
  @apply print:hidden;
}

footer address {
  @apply not-italic;
}

footer p {
  @apply my-2;
}

.provider-identification a {
  @apply inline-flex items-center min-h-11;
}

footer small {
  font-size: inherit;
}
</style>
