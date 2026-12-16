<script setup lang="ts">
/**
 * Provider identification of the legal notice, as § 5 DDG requires: the association as the
 * provider of the website and of its profiles in social networks with its postal address, which is
 * its address in the register of associations, the members of the board who represent it, two
 * quick ways to contact it and its entry in the register of associations with its statutes, and
 * the person responsible for the content under § 18 Abs. 2 MStV.
 */
import LinkList from '~/components/patterns/LinkList.vue'
</script>

<template>
  <section>
    <h2>Anbieter</h2>
    <address class="provider-address">
      <p>
        Digitale Barrierefreiheit e.V.<br />
        Postfach 4104<br />
        90021 N&uuml;rnberg
      </p>
    </address>
    <p>Dieses Impressum gilt auch f&uuml;r unsere Profile bei LinkedIn, X und YouTube.</p>
  </section>
  <section>
    <h2>Vertretung</h2>
    <p>Jedes Mitglied des Vorstands vertritt den Verein allein:</p>
    <ul>
      <li>Thomas Emanuell Josef Worm</li>
      <li>Markus Wilfinger</li>
    </ul>
  </section>
  <section>
    <h2>Kontakt</h2>
    <p>
      E-Mail:
      <a href="mailto:verein@digitale-barrierefreiheit.org">verein@digitale-barrierefreiheit.org</a>
    </p>
    <p>Telefon: <a href="tel:+4991147794240">0911 4779424-0</a>, freitags von 12 bis 16 Uhr</p>
  </section>
  <section>
    <h2>Registereintrag</h2>
    <p>Vereinsregister des Amtsgerichts N&uuml;rnberg, VR 203143</p>
    <LinkList>
      <li><a href="/files/satzung.pdf">Satzung (PDF, 388&nbsp;KB)</a></li>
    </LinkList>
  </section>
  <section>
    <h2>Verantwortlich f&uuml;r den Inhalt</h2>
    <p>
      Thomas Emanuell Josef Worm, Anschrift wie beim Anbieter (&sect;&nbsp;18 Absatz 2
      Medienstaatsvertrag)
    </p>
  </section>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.provider-address {
  @apply not-italic;
}
</style>
