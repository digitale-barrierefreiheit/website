<script setup lang="ts">
/**
 * Links to the profiles of the association in social networks and to its app in the app stores,
 * with the privacy policies of their providers, the joint controllership with LinkedIn for the
 * statistics of the page of the association, and the statistics of its profiles on X and YouTube.
 */
import LinkList from '~/components/patterns/LinkList.vue'
</script>

<template>
  <section>
    <h2>Soziale Netzwerke und App-Stores</h2>
    <p>
      Wir verlinken auf unsere Profile bei LinkedIn, X und YouTube und auf unsere App im App Store
      und bei Google Play. Erst wenn du einem Link folgst, verbindet sich dein Browser mit dem
      Anbieter. Dort gilt dessen Datenschutzerkl&auml;rung:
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
    <p>
      Auf unseren Profilen informieren wir &uuml;ber unsere Arbeit und beantworten Nachrichten
      (Artikel 6 Absatz 1 Buchstabe f DSGVO). F&uuml;r die Statistiken unserer Seite bei LinkedIn
      sind wir gemeinsam mit der LinkedIn Ireland Unlimited Company verantwortlich (Artikel 26
      DSGVO). Deine Rechte kannst du auch bei LinkedIn geltend machen. Was wir mit LinkedIn
      vereinbart haben, steht in dieser Vereinbarung:
    </p>
    <LinkList>
      <li>
        <a href="https://legal.linkedin.com/pages-joint-controller-addendum" hreflang="en"
          >Vereinbarung von LinkedIn &uuml;ber die gemeinsame Verantwortung (englisch)</a
        >
      </li>
    </LinkList>
    <p>
      Auch X und YouTube zeigen uns Statistiken zu unseren Profilen, zum Beispiel wie oft ein
      Beitrag angesehen wurde. Wir sehen darin nur zusammengefasste Zahlen. Sie helfen uns, unsere
      &Ouml;ffentlichkeitsarbeit zu verbessern (Artikel 6 Absatz 1 Buchstabe f DSGVO). Die Daten
      daf&uuml;r erheben die X Internet Unlimited Company und die Google Ireland Limited, beide in
      Dublin, Irland. Deine Rechte kannst du bei uns und bei den Anbietern geltend machen.
    </p>
  </section>
</template>
