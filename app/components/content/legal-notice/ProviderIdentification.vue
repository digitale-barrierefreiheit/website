<script setup lang="ts">
/**
 * Provider identification of the legal notice: the association as the provider of the website
 * with its address, the members of the board who represent it, two quick ways to contact it and its
 * entry in the register of associations, as § 5 DDG requires, and the person responsible for the
 * content under § 18 Abs. 2 MStV. It also covers the profiles of the association in social
 * networks.
 */
</script>

<template>
  <section>
    <h2>Anbieter</h2>
    <address class="provider-address">
      <p>
        Digitale Barrierefreiheit e.V.<br />
        [offen: Stra&szlig;e und Hausnummer]<br />
        [offen: Postleitzahl] N&uuml;rnberg
      </p>
    </address>
    <p>Postanschrift: Postfach 4104, 90021 N&uuml;rnberg</p>
  </section>
  <section>
    <h2>Vertretung</h2>
    <p>
      Den Verein vertritt sein Vorstand nach &sect;&nbsp;26 B&uuml;rgerliches Gesetzbuch (<abbr
        title="B&uuml;rgerliches Gesetzbuch"
        >BGB</abbr
      >). Vertretungsberechtigt sind:
    </p>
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
    <p>
      Der Verein ist im Vereinsregister des Amtsgerichts N&uuml;rnberg unter der Nummer VR 203143
      eingetragen. Sein Sitz ist N&uuml;rnberg.
    </p>
  </section>
  <section>
    <h2>Verantwortlich f&uuml;r den Inhalt</h2>
    <p>
      Verantwortlich f&uuml;r den Inhalt nach &sect;&nbsp;18 Absatz 2 Medienstaatsvertrag: Thomas
      Emanuell Josef Worm, Anschrift wie beim Anbieter.
    </p>
  </section>
  <section>
    <h2>Profile in sozialen Netzwerken</h2>
    <p>Dieses Impressum gilt auch f&uuml;r die Profile des Vereins bei LinkedIn, X und YouTube.</p>
  </section>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.provider-address {
  @apply not-italic;
}
</style>
