<script setup lang="ts">
/**
 * Links to other websites, such as the profiles of the association in social networks and its app
 * in the app stores, with the privacy policies of their providers and the joint controllership
 * with LinkedIn for the statistics of the page of the association.
 */
import LinkList from '~/components/patterns/LinkList.vue'
</script>

<template>
  <section>
    <h2>Links zu anderen Websites</h2>
    <p>
      Unsere Website verlinkt auf unsere Profile bei LinkedIn, X und YouTube und auf unsere App im
      App Store und bei Google Play. Das sind einfache Links: Erst wenn du einem folgst, verbindet
      sich dein Browser mit dem anderen Anbieter. Dort gelten dessen Datenschutzbestimmungen:
    </p>
    <LinkList>
      <li>
        <a href="https://www.linkedin.com/legal/privacy-policy" hreflang="en"
          >Datenschutzrichtlinie von LinkedIn (englisch)</a
        >
      </li>
      <li><a href="https://x.com/de/privacy">Datenschutzrichtlinie von X</a></li>
      <li>
        <a href="https://policies.google.com/privacy?hl=de"
          >Datenschutzerkl&auml;rung von Google f&uuml;r YouTube und Google Play</a
        >
      </li>
      <li>
        <a href="https://www.apple.com/de/legal/privacy/"
          >Datenschutzrichtlinie von Apple f&uuml;r den App Store</a
        >
      </li>
    </LinkList>
    <h3>Unsere Profile in sozialen Netzwerken</h3>
    <p>
      Auf unseren Profilen informieren wir &uuml;ber unsere Arbeit. Das ist unser berechtigtes
      Interesse (Artikel 6 Absatz 1 Buchstabe f DSGVO). Wenn du uns dort schreibst oder
      kommentierst, sehen wir, was du uns schickst oder &ouml;ffentlich teilst.
    </p>
    <p>
      F&uuml;r die Statistiken &uuml;ber die Besuche unserer Seite bei LinkedIn sind wir gemeinsam
      mit der LinkedIn Ireland Unlimited Company verantwortlich (Artikel 26 DSGVO). Deine Rechte
      dazu kannst du direkt bei LinkedIn geltend machen. Was wir mit LinkedIn vereinbart haben,
      steht in dieser Vereinbarung:
    </p>
    <LinkList>
      <li>
        <a href="https://legal.linkedin.com/pages-joint-controller-addendum" hreflang="en"
          >Vereinbarung von LinkedIn &uuml;ber die gemeinsame Verantwortung (englisch)</a
        >
      </li>
    </LinkList>
  </section>
</template>
