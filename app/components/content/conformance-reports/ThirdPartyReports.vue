<script setup lang="ts">
/**
 * Entries of the register for the services of other providers that visitors reach through the
 * website: whether a conformance report exists for each of them and where to find it or what the
 * provider publishes on accessibility instead.
 */
import LinkList from '~/components/patterns/LinkList.vue'
</script>

<template>
  <section>
    <h2>Dienste anderer Anbieter</h2>
    <p>
      &Uuml;ber unsere Website erreichst du auch Dienste anderer Anbieter. F&uuml;r ihre
      Barrierefreiheit sind diese Anbieter verantwortlich. Am
      <time datetime="2026-12-15">15. Dezember 2026</time> haben wir nach ihren
      Konformit&auml;tsberichten gesucht.
    </p>
    <h3>Mitgliederbereich: SharePoint Online</h3>
    <p>
      Unser Mitgliederbereich nutzt SharePoint Online von Microsoft. F&uuml;r die Webversion von
      SharePoint Online hat Microsoft einen Konformit&auml;tsbericht vom
      <time datetime="2026-01-28">28. Januar 2026</time> ver&ouml;ffentlicht. Er bewertet sie unter
      anderem nach WCAG 2.2 und EN 301 549. Du findest ihn im Verzeichnis von Microsoft, wenn du
      dort nach &bdquo;SharePoint&ldquo; suchst:
    </p>
    <LinkList>
      <li>
        <a href="https://aka.ms/AccessibilityReports" hreflang="en"
          >Verzeichnis der Konformit&auml;tsberichte von Microsoft (englisch)</a
        >
      </li>
    </LinkList>
    <h3>Anmeldung: Microsoft Authenticator</h3>
    <p>
      F&uuml;r die Anmeldung im Mitgliederbereich verlangt Microsoft einen zweiten Faktor, in der
      Regel die App Microsoft Authenticator. Im Verzeichnis von Microsoft gibt es f&uuml;r diese App
      derzeit keinen Konformit&auml;tsbericht.
    </p>
    <h3>LinkedIn</h3>
    <p>
      F&uuml;r LinkedIn haben wir keinen Konformit&auml;tsbericht gefunden. Was LinkedIn f&uuml;r
      die Barrierefreiheit tut, beschreibt es auf einer eigenen Seite:
    </p>
    <LinkList>
      <li>
        <a href="https://www.linkedin.com/accessibility" hreflang="en"
          >Seite zur Barrierefreiheit von LinkedIn (englisch)</a
        >
      </li>
    </LinkList>
    <h3>X</h3>
    <p>
      F&uuml;r X haben wir keinen Konformit&auml;tsbericht gefunden. Hinweise gibt X in seiner
      Hilfe:
    </p>
    <LinkList>
      <li>
        <a href="https://help.x.com/de/resources/accessibility">Hilfe zur Barrierefreiheit von X</a>
      </li>
    </LinkList>
    <h3>YouTube</h3>
    <p>
      F&uuml;r YouTube hat Google keinen Konformit&auml;tsbericht ver&ouml;ffentlicht. YouTube fehlt
      in Googles Verzeichnis der Konformit&auml;tsberichte. Wie du YouTube mit einem Screenreader
      nutzt, erkl&auml;rt die Hilfe von YouTube.
    </p>
    <LinkList>
      <li>
        <a href="https://accessibility.google/accessibility-conformance-reports" hreflang="en"
          >Verzeichnis der Konformit&auml;tsberichte von Google (englisch)</a
        >
      </li>
      <li>
        <a href="https://support.google.com/youtube/answer/189278?hl=de"
          >YouTube mit einem Screenreader verwenden</a
        >
      </li>
    </LinkList>
  </section>
</template>
