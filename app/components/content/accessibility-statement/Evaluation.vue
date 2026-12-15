<script setup lang="ts">
/**
 * How the accessibility of the website was evaluated for the statement: the date and methods of
 * the self-assessment, what is still open, and when the statement is reviewed.
 */
import { REPORT_DATE } from '~/conformance-report'
import { formatLongDate } from '~/dates'
</script>

<template>
  <section>
    <h2>Wie wir die Barrierefreiheit pr&uuml;fen</h2>
    <p>
      Diese Erkl&auml;rung beruht auf einer Selbstbewertung vom
      <time :datetime="REPORT_DATE">{{ formatLongDate(REPORT_DATE) }}</time>. Daf&uuml;r haben wir:
    </p>
    <ul>
      <li>
        jede Seite automatisch nach den Regeln der WCAG 2.2 gepr&uuml;ft, im hellen und im dunklen
        Farbschema und auf breiten und schmalen Bildschirmen,
      </li>
      <li>
        mit eigenen automatischen Tests Kontraste, Textgr&ouml;&szlig;en, Zeilenl&auml;ngen,
        Zeichenabst&auml;nde, die Vergr&ouml;&szlig;erung und den Druck gepr&uuml;ft,
      </li>
      <li>jede Seite in einem Textbrowser und ohne JavaScript und Stylesheets gepr&uuml;ft,</li>
      <li>den Quelltext der Seiten und die Struktur des Mitgliedsantrags einzeln durchgesehen.</li>
    </ul>
    <p>
      Die automatischen Tests laufen bei jeder &Auml;nderung der Website. Eine Pr&uuml;fung mit
      Screenreadern steht noch aus.
    </p>
    <p>
      Diese Erkl&auml;rung haben wir am selben Tag erstellt. Wir &uuml;berpr&uuml;fen sie mindestens
      einmal im Jahr und immer dann, wenn wir die Website wesentlich &auml;ndern.
    </p>
  </section>
</template>
