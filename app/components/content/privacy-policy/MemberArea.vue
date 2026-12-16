<script setup lang="ts">
/**
 * Processing of personal data in the member area, which Microsoft runs in Microsoft 365, with the
 * privacy statement of Microsoft, which applies to the sign-in.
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
      Rechtsgrundlage ist deine Mitgliedschaft (Artikel 6 Absatz 1 Buchstabe b DSGVO). F&uuml;r die
      Anmeldung gilt zus&auml;tzlich die Datenschutzerkl&auml;rung von Microsoft:
    </p>
    <LinkList>
      <li>
        <a href="https://www.microsoft.com/de-de/privacy/privacystatement"
          >Datenschutzerkl&auml;rung von Microsoft</a
        >
      </li>
    </LinkList>
  </section>
</template>
