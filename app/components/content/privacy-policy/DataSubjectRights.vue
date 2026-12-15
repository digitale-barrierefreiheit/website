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
    <p>Du hast das Recht,</p>
    <ul>
      <li>zu erfahren, welche Daten wir &uuml;ber dich speichern (Artikel 15 DSGVO),</li>
      <li>falsche Daten berichtigen zu lassen (Artikel 16 DSGVO),</li>
      <li>deine Daten l&ouml;schen zu lassen (Artikel 17 DSGVO),</li>
      <li>die Verarbeitung deiner Daten einschr&auml;nken zu lassen (Artikel 18 DSGVO),</li>
      <li>
        deine Daten in einem &uuml;blichen, maschinenlesbaren Format zu bekommen (Artikel 20 DSGVO)
        und
      </li>
      <li>
        eine Einwilligung jederzeit f&uuml;r die Zukunft zu widerrufen (Artikel 7 Absatz 3 DSGVO).
      </li>
    </ul>
    <p>
      Schreib uns daf&uuml;r einfach eine E-Mail an
      <a href="mailto:verein@digitale-barrierefreiheit.org">verein@digitale-barrierefreiheit.org</a
      >.
    </p>
    <h3>Widerspruchsrecht</h3>
    <p>
      Verarbeiten wir deine Daten wegen unseres berechtigten Interesses (Artikel 6 Absatz 1
      Buchstabe f DSGVO), kannst du dem jederzeit widersprechen, wenn sich das aus deiner besonderen
      Situation ergibt (Artikel 21 DSGVO). Dann verarbeiten wir deine Daten nicht mehr, es sei denn,
      wir haben zwingende schutzw&uuml;rdige Gr&uuml;nde, die deine Interessen &uuml;berwiegen, oder
      wir brauchen die Daten, um Rechtsanspr&uuml;che geltend zu machen oder abzuwehren.
    </p>
    <h3>Beschwerde bei der Aufsichtsbeh&ouml;rde</h3>
    <p>
      Du kannst dich bei einer Aufsichtsbeh&ouml;rde f&uuml;r den Datenschutz beschweren (Artikel 77
      DSGVO). F&uuml;r uns ist das Bayerische Landesamt f&uuml;r Datenschutzaufsicht zust&auml;ndig,
      Promenade 18, 91522 Ansbach. Du kannst deine Beschwerde auch online einreichen:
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
