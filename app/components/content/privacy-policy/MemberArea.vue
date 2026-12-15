<script setup lang="ts">
/**
 * Processing of personal data in the member area, which Microsoft runs in Microsoft 365.
 */
import LinkList from '~/components/patterns/LinkList.vue'
</script>

<template>
  <section>
    <h2>Mitgliederbereich</h2>
    <p>
      Unser Mitgliederbereich ist eine Website in Microsoft 365, SharePoint Online. Der Link
      &bdquo;Login&ldquo; f&uuml;hrt dorthin. Damit verl&auml;sst du unsere Website.
    </p>
    <p>
      Wenn du dich anmeldest, verarbeitet Microsoft deine Anmeldedaten, zum Beispiel deinen Namen,
      deine E-Mail-Adresse und Angaben zu deinem Ger&auml;t. F&uuml;r die Anmeldung verlangt
      Microsoft einen zweiten Faktor, in der Regel die App Microsoft Authenticator. Rechtsgrundlage
      ist deine Mitgliedschaft (Artikel 6 Absatz 1 Buchstabe b DSGVO).
    </p>
    <p>
      Die Inhalte des Mitgliederbereichs verarbeitet Microsoft in unserem Auftrag. F&uuml;r die
      Anmeldung und die App gelten zus&auml;tzlich die Datenschutzbestimmungen von Microsoft:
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
