<script setup lang="ts">
/**
 * Processing of personal data in the member area, which Microsoft runs in Microsoft 365: the
 * sign-in, its protection, the retention of logs and accounts, and the privacy statement of
 * Microsoft, which applies to the sign-in.
 */
import LinkList from '~/components/patterns/LinkList.vue'
</script>

<template>
  <section>
    <h2>Mitgliederbereich</h2>
    <p>
      Der Link &bdquo;Login&ldquo; f&uuml;hrt zu unserem Mitgliederbereich in Microsoft 365
      (SharePoint Online). Seine Inhalte verarbeitet Microsoft in unserem Auftrag in Rechenzentren
      in der Europ&auml;ischen Union. Wenn du dich anmeldest, verarbeitet Microsoft deine
      Anmeldedaten, etwa deinen Namen, deine E-Mail-Adresse und Angaben zu deinem Ger&auml;t.
      Rechtsgrundlage ist deine Mitgliedschaft (Artikel 6 Absatz 1 Buchstabe b DSGVO).
    </p>
    <p>
      F&uuml;r die Anmeldung in zwei Schritten speichern wir, womit du sie best&auml;tigst, etwa
      deine Telefonnummer oder eine App. Jede Anmeldung protokollieren wir mit Zeitpunkt, IP-Adresse
      und Ger&auml;t. So sch&uuml;tzen wir dein Konto und unsere Systeme vor Missbrauch. Das ist
      unser berechtigtes Interesse (Artikel 6 Absatz 1 Buchstabe f DSGVO).
    </p>
    <p>
      Die Protokolle l&ouml;schen wir nach h&ouml;chstens zw&ouml;lf Monaten, au&szlig;er wir
      m&uuml;ssen noch einen Sicherheitsvorfall aufkl&auml;ren. Endet deine Mitgliedschaft, sperren
      wir dein Konto sofort und l&ouml;schen es in der Regel nach sp&auml;testens zw&ouml;lf
      Monaten.
    </p>
    <p>F&uuml;r die Anmeldung gilt zus&auml;tzlich die Datenschutzerkl&auml;rung von Microsoft:</p>
    <LinkList>
      <li>
        <a href="https://www.microsoft.com/de-de/privacy/privacystatement"
          >Datenschutzerkl&auml;rung von Microsoft</a
        >
      </li>
    </LinkList>
  </section>
</template>
