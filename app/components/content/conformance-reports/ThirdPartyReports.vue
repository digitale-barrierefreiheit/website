<script setup lang="ts">
/**
 * Entries of the register for the services of other providers that visitors reach through the
 * website: whether a conformance report exists for each of them and where to find it.
 */
import LinkList from '~/components/patterns/LinkList.vue'
</script>

<template>
  <section>
    <h2>Dienste anderer Anbieter</h2>
    <p>
      F&uuml;r die Barrierefreiheit dieser Dienste sind ihre Anbieter verantwortlich. Wir haben am
      <time datetime="2026-12-15">15. Dezember 2026</time> nach ihren Konformit&auml;tsberichten
      gesucht.
    </p>
    <h3>Mitgliederbereich: SharePoint Online</h3>
    <p>
      Microsoft hat f&uuml;r die Webversion von SharePoint Online einen Konformit&auml;tsbericht vom
      <time datetime="2026-01-28">28. Januar 2026</time> ver&ouml;ffentlicht. Du findest ihn im
      Verzeichnis von Microsoft unter &bdquo;SharePoint&ldquo;:
    </p>
    <LinkList>
      <li>
        <a href="https://aka.ms/AccessibilityReports" hreflang="en"
          >Verzeichnis der Konformit&auml;tsberichte von Microsoft (englisch)</a
        >
      </li>
    </LinkList>
    <h3>Anmeldung: Microsoft Authenticator</h3>
    <p>Im Verzeichnis von Microsoft gibt es f&uuml;r diese App keinen Konformit&auml;tsbericht.</p>
    <h3>Soziale Netzwerke: LinkedIn, X und YouTube</h3>
    <p>F&uuml;r LinkedIn, X und YouTube haben wir keine Konformit&auml;tsberichte gefunden.</p>
  </section>
</template>
