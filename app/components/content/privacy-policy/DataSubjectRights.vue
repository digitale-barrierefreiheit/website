<script setup lang="ts">
/**
 * Rights of the people whose data the association processes: the rights of access, rectification,
 * erasure, restriction and portability, the withdrawal of consent, the right to object, presented
 * separately, and the right to lodge a complaint with the supervisory authority.
 */
import LinkList from '~/components/patterns/LinkList.vue'
</script>

<template>
  <section>
    <h2>Deine Rechte</h2>
    <p>Du hast das Recht auf</p>
    <ul>
      <li>Auskunft &uuml;ber deine Daten (Artikel 15 DSGVO),</li>
      <li>Berichtigung falscher Daten (Artikel 16 DSGVO),</li>
      <li>L&ouml;schung deiner Daten (Artikel 17 DSGVO),</li>
      <li>Einschr&auml;nkung der Verarbeitung (Artikel 18 DSGVO),</li>
      <li>
        Herausgabe deiner Daten in einem &uuml;blichen, maschinenlesbaren Format (Artikel 20 DSGVO)
        und
      </li>
      <li>
        Widerruf einer Einwilligung mit Wirkung f&uuml;r die Zukunft (Artikel 7 Absatz 3 DSGVO).
      </li>
    </ul>
    <p>
      Schreib uns daf&uuml;r an
      <a href="mailto:verein@digitale-barrierefreiheit.org">verein@digitale-barrierefreiheit.org</a
      >.
    </p>
    <h3>Widerspruchsrecht</h3>
    <p>
      Verarbeiten wir deine Daten wegen unseres berechtigten Interesses (Artikel 6 Absatz 1
      Buchstabe f DSGVO), kannst du dem aus Gr&uuml;nden deiner besonderen Situation jederzeit
      widersprechen (Artikel 21 DSGVO).
    </p>
    <h3>Beschwerde bei der Aufsichtsbeh&ouml;rde</h3>
    <p>
      Du kannst dich bei einer Aufsichtsbeh&ouml;rde f&uuml;r den Datenschutz beschweren (Artikel 77
      DSGVO). F&uuml;r uns ist das Bayerische Landesamt f&uuml;r Datenschutzaufsicht zust&auml;ndig:
    </p>
    <LinkList>
      <li>
        <a href="https://www.lda.bayern.de/de/beschwerde.html"
          >Beschwerde beim Bayerischen Landesamt f&uuml;r Datenschutzaufsicht</a
        >
      </li>
    </LinkList>
  </section>
</template>
