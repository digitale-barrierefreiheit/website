/**
 * Results of the conformance report of the website, which follows the structure of the VPAT® 2.5Rev
 * EU: how far the web pages and the membership application and the statutes in PDF format meet
 * every success criterion of WCAG 2.2 and the clauses of EN 301 549 V3.2.1, with remarks that
 * explain each rating.
 *
 * @module
 */

/**
 * Conformance level of a criterion, with the terms that the VPAT® defines.
 */
export type ConformanceLevel =
  'supports' | 'partially-supports' | 'does-not-support' | 'not-applicable' | 'not-evaluated'

/**
 * Rating of a criterion of a standard.
 */
export interface CriterionResult {
  /** Number of the criterion or clause, e.g. `1.4.3` or `4.2.1`. */
  id: string
  /** German name of the criterion or clause. */
  name: string
  /** How far the website meets the criterion. */
  conformance: ConformanceLevel
  /** Explanation of the rating, which names the affected part of the website. */
  remarks: string
}

/**
 * Rating of a success criterion of WCAG 2.2.
 */
export interface WcagResult extends CriterionResult {
  /** Level of the success criterion. */
  level: 'A' | 'AA' | 'AAA'
}

/**
 * German names of the conformance levels, as the report shows them.
 */
export const CONFORMANCE_LEVEL_NAMES: Readonly<Record<ConformanceLevel, string>> = {
  supports: 'Unterstützt',
  'partially-supports': 'Teilweise unterstützt',
  'does-not-support': 'Nicht unterstützt',
  'not-applicable': 'Nicht anwendbar',
  'not-evaluated': 'Nicht bewertet',
}

/**
 * Date of the report in ISO 8601 format.
 */
export const REPORT_DATE = '2026-12-15'

/**
 * Ratings of all success criteria of WCAG 2.2 in their order, including 4.1.1 Parsing, which WCAG
 * 2.2 no longer contains but WCAG 2.0, WCAG 2.1 and EN 301 549 V3.2.1 still do. The names follow the
 * German translation of WCAG 2.2 by Sandra Kallmeyer, which builds on the authorized German
 * translation of WCAG 2.0.
 */
export const WCAG_RESULTS: readonly WcagResult[] = [
  {
    id: '1.1.1',
    name: 'Nicht-Text-Inhalt',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Informative Bilder und Symbole haben Textalternativen, dekorative Bilder sind für Hilfsmittel verborgen. Das Logo im Mitgliedsantrag und in der Satzung (PDF) hat einen Alternativtext.',
  },
  {
    id: '1.2.1',
    name: 'Reine Audio- und Videoinhalte (aufgezeichnet)',
    level: 'A',
    conformance: 'not-applicable',
    remarks: 'Die Website enthält keine Audio- oder Videoinhalte.',
  },
  {
    id: '1.2.2',
    name: 'Untertitel (aufgezeichnet)',
    level: 'A',
    conformance: 'not-applicable',
    remarks: 'Die Website enthält keine Videos.',
  },
  {
    id: '1.2.3',
    name: 'Audiodeskription oder Medienalternative (aufgezeichnet)',
    level: 'A',
    conformance: 'not-applicable',
    remarks: 'Die Website enthält keine Videos.',
  },
  {
    id: '1.2.4',
    name: 'Untertitel (Live)',
    level: 'AA',
    conformance: 'not-applicable',
    remarks: 'Die Website überträgt keine Live-Inhalte.',
  },
  {
    id: '1.2.5',
    name: 'Audiodeskription (aufgezeichnet)',
    level: 'AA',
    conformance: 'not-applicable',
    remarks: 'Die Website enthält keine Videos.',
  },
  {
    id: '1.2.6',
    name: 'Gebärdensprache (aufgezeichnet)',
    level: 'AAA',
    conformance: 'not-applicable',
    remarks: 'Die Website enthält keine Videos.',
  },
  {
    id: '1.2.7',
    name: 'Erweiterte Audiodeskription (aufgezeichnet)',
    level: 'AAA',
    conformance: 'not-applicable',
    remarks: 'Die Website enthält keine Videos.',
  },
  {
    id: '1.2.8',
    name: 'Medienalternative (aufgezeichnet)',
    level: 'AAA',
    conformance: 'not-applicable',
    remarks: 'Die Website enthält keine Videos.',
  },
  {
    id: '1.2.9',
    name: 'Reiner Audioinhalt (Live)',
    level: 'AAA',
    conformance: 'not-applicable',
    remarks: 'Die Website überträgt keine Live-Inhalte.',
  },
  {
    id: '1.3.1',
    name: 'Info und Beziehungen',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Überschriften, Listen, Tabellen, Landmarken und Beschriftungen sind im Code ausgezeichnet. Der Mitgliedsantrag (PDF) ist getaggt: Seine Überschriften, Absätze und alle Formularfelder sind in der Struktur enthalten, die Screenreader vorlesen, und seine Pflichtfelder sind als solche ausgezeichnet. Die Satzung (PDF) ist getaggt: Ihre Überschriften, Absätze und nummerierten Listen sind ausgezeichnet.',
  },
  {
    id: '1.3.2',
    name: 'Bedeutungstragende Reihenfolge',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Die Reihenfolge im Code entspricht der Lesereihenfolge, auch auf schmalen Bildschirmen und im Ausdruck.',
  },
  {
    id: '1.3.3',
    name: 'Sensorische Eigenschaften',
    level: 'A',
    conformance: 'supports',
    remarks: 'Anweisungen beziehen sich nicht allein auf Form, Farbe, Größe, Lage oder Klang.',
  },
  {
    id: '1.3.4',
    name: 'Bildschirmausrichtung',
    level: 'AA',
    conformance: 'supports',
    remarks: 'Die Website funktioniert im Hoch- und im Querformat.',
  },
  {
    id: '1.3.5',
    name: 'Bestimmung des Eingabezwecks',
    level: 'AA',
    conformance: 'not-applicable',
    remarks:
      'Die Webseiten haben keine Eingabefelder. Im PDF-Format lässt sich der Zweck eines Eingabefelds nicht maschinenlesbar angeben.',
  },
  {
    id: '1.3.6',
    name: 'Bestimmung des Zwecks',
    level: 'AAA',
    conformance: 'supports',
    remarks:
      'Landmarken kennzeichnen die Bereiche jeder Seite, und alle Bedienelemente sind Standardelemente von HTML.',
  },
  {
    id: '1.4.1',
    name: 'Benutzung von Farbe',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Links sind unterstrichen. Die Bewertungen im Anbietervergleich nennen ihre Bedeutung auch in Text und mit Symbolen.',
  },
  {
    id: '1.4.2',
    name: 'Audio-Steuerelement',
    level: 'A',
    conformance: 'not-applicable',
    remarks: 'Die Website spielt keine Audioinhalte ab.',
  },
  {
    id: '1.4.3',
    name: 'Kontrast (Minimum)',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Text hat im hellen und im dunklen Modus einen Kontrast von mindestens 7:1, großer Text von mindestens 4,5:1.',
  },
  {
    id: '1.4.4',
    name: 'Textgröße ändern',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Text lässt sich ohne Verlust von Inhalt oder Funktion auf das Doppelte vergrößern. Die Schriftgrößen folgen der Einstellung des Browsers.',
  },
  {
    id: '1.4.5',
    name: 'Bilder eines Textes',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Text ist als Text gesetzt. Bilder von Text gibt es nur im Logo des Vereins und in den Abzeichen der App-Stores.',
  },
  {
    id: '1.4.6',
    name: 'Kontrast (erhöht)',
    level: 'AAA',
    conformance: 'supports',
    remarks:
      'Text hat einen Kontrast von mindestens 7:1, großer Text von mindestens 4,5:1, auch über Bildern und Farbverläufen.',
  },
  {
    id: '1.4.7',
    name: 'Leiser oder kein Hintergrund-Audioinhalt',
    level: 'AAA',
    conformance: 'not-applicable',
    remarks: 'Die Website enthält keine Audioinhalte.',
  },
  {
    id: '1.4.8',
    name: 'Visuelle Präsentation',
    level: 'AAA',
    conformance: 'partially-supports',
    remarks:
      'Webseiten: Zeilen sind höchstens 80 Zeichen lang, Text ist linksbündig und hat einen Zeilenabstand des 1,6-Fachen. Farben und Abstände lassen sich im Browser anpassen, und Text lässt sich auf das Doppelte vergrößern, ohne seitlich zu scrollen. Mitgliedsantrag und Satzung (PDF): Einige Zeilen sind bis zu 94 Zeichen lang, und der Zeilenabstand beträgt etwa das 1,4-Fache.',
  },
  {
    id: '1.4.9',
    name: 'Bilder eines Textes (keine Ausnahme)',
    level: 'AAA',
    conformance: 'supports',
    remarks:
      'Bilder von Text gibt es nur in Logos und in den Abzeichen der App-Stores, deren Gestaltung ihre Inhaber vorgeben.',
  },
  {
    id: '1.4.10',
    name: 'Umfluss',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Bei 320 CSS-Pixeln Breite, also bei Vergrößerung auf das Vierfache, scrollt keine Seite seitlich. Nur Tabellen scrollen in einem eigenen Bereich, wie es für zweidimensionale Inhalte erlaubt ist.',
  },
  {
    id: '1.4.11',
    name: 'Nicht-Text-Kontrast',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Fokusrahmen, Symbole und die Grenzen von Bedienelementen heben sich mit mindestens 3:1 von ihrer Umgebung ab.',
  },
  {
    id: '1.4.12',
    name: 'Textabstand',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Mit vergrößerten Abständen von Zeilen, Absätzen, Buchstaben und Wörtern bleibt aller Text sichtbar, und nichts überlappt.',
  },
  {
    id: '1.4.13',
    name: 'Inhalt bei Überfahren mit dem Zeiger oder Tastaturfokus',
    level: 'AA',
    conformance: 'not-applicable',
    remarks: 'Die Website blendet beim Überfahren oder Fokussieren keine zusätzlichen Inhalte ein.',
  },
  {
    id: '2.1.1',
    name: 'Tastatur',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Alle Funktionen lassen sich mit der Tastatur bedienen, auch das Menü und die seitlich scrollbaren Tabellen.',
  },
  {
    id: '2.1.2',
    name: 'Keine Tastaturfalle',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Der Fokus lässt sich mit der Tastatur aus jedem Element wieder herausbewegen. Das Menü schließt auch mit der Escape-Taste.',
  },
  {
    id: '2.1.3',
    name: 'Tastatur (keine Ausnahme)',
    level: 'AAA',
    conformance: 'supports',
    remarks: 'Alle Funktionen lassen sich ohne Ausnahme mit der Tastatur bedienen.',
  },
  {
    id: '2.1.4',
    name: 'Zeichentastenbefehle',
    level: 'A',
    conformance: 'not-applicable',
    remarks: 'Die Website verwendet keine Tastaturkürzel aus einzelnen Zeichen.',
  },
  {
    id: '2.2.1',
    name: 'Zeiteinteilung anpassbar',
    level: 'A',
    conformance: 'not-applicable',
    remarks: 'Die Website setzt keine Zeitbegrenzungen.',
  },
  {
    id: '2.2.2',
    name: 'Pausieren, beenden, ausblenden',
    level: 'A',
    conformance: 'not-applicable',
    remarks:
      'Die Website enthält keine Inhalte, die sich von selbst bewegen, blinken, scrollen oder aktualisieren.',
  },
  {
    id: '2.2.3',
    name: 'Keine Zeiteinteilung',
    level: 'AAA',
    conformance: 'not-applicable',
    remarks: 'Die Website setzt keine Zeitbegrenzungen.',
  },
  {
    id: '2.2.4',
    name: 'Unterbrechungen',
    level: 'AAA',
    conformance: 'not-applicable',
    remarks: 'Die Website unterbricht nicht mit Meldungen oder Aktualisierungen.',
  },
  {
    id: '2.2.5',
    name: 'Erneute Authentifizierung',
    level: 'AAA',
    conformance: 'not-applicable',
    remarks: 'Die Website hat keine Anmeldung.',
  },
  {
    id: '2.2.6',
    name: 'Zeitüberschreitung',
    level: 'AAA',
    conformance: 'not-applicable',
    remarks: 'Die Website hat keine Zeitbegrenzungen, bei denen Daten verloren gehen.',
  },
  {
    id: '2.3.1',
    name: 'Grenzwert von dreimaligem Blitzen oder weniger',
    level: 'A',
    conformance: 'supports',
    remarks: 'Nichts auf der Website blitzt.',
  },
  {
    id: '2.3.2',
    name: 'Drei Blitze',
    level: 'AAA',
    conformance: 'supports',
    remarks: 'Nichts auf der Website blitzt.',
  },
  {
    id: '2.3.3',
    name: 'Animation durch Interaktionen',
    level: 'AAA',
    conformance: 'supports',
    remarks:
      'Bewegungen, etwa das Vergrößern von Bildern unter dem Mauszeiger, entfallen, wenn im System reduzierte Bewegung eingestellt ist.',
  },
  {
    id: '2.4.1',
    name: 'Blöcke umgehen',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Ein Link am Anfang jeder Seite springt zum Hauptinhalt. Landmarken und Überschriften gliedern jede Seite.',
  },
  {
    id: '2.4.2',
    name: 'Seite mit Titel versehen',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Jede Seite hat einen eigenen, beschreibenden Titel. Der Mitgliedsantrag (PDF) hat den Titel „Mitgliedsantrag – Digitale Barrierefreiheit e.V.“, den Programme statt des Dateinamens anzeigen, die Satzung (PDF) den Titel „Satzung – Digitale Barrierefreiheit e.V.“.',
  },
  {
    id: '2.4.3',
    name: 'Fokus-Reihenfolge',
    level: 'A',
    conformance: 'supports',
    remarks: 'Der Fokus folgt der Lese- und Bedienreihenfolge, auch im geöffneten Menü.',
  },
  {
    id: '2.4.4',
    name: 'Linkzweck (im Kontext)',
    level: 'A',
    conformance: 'supports',
    remarks: 'Jeder Link ist aus seinem Text oder aus dem Satz, in dem er steht, verständlich.',
  },
  {
    id: '2.4.5',
    name: 'Verschiedene Methoden',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Jede Seite ist über die Navigation oder die Übersicht ihres Bereichs und über die Seitenübersicht erreichbar.',
  },
  {
    id: '2.4.6',
    name: 'Überschriften und Beschriftungen',
    level: 'AA',
    conformance: 'supports',
    remarks: 'Überschriften und Beschriftungen beschreiben Thema und Zweck.',
  },
  {
    id: '2.4.7',
    name: 'Fokus sichtbar',
    level: 'AA',
    conformance: 'supports',
    remarks: 'Jedes Element mit Fokus zeigt einen deutlichen Rahmen in Anthrazit mit gelbem Saum.',
  },
  {
    id: '2.4.8',
    name: 'Position',
    level: 'AAA',
    conformance: 'supports',
    remarks: 'Eine Brotkrümelnavigation zeigt auf jeder Unterseite, wo sie in der Website liegt.',
  },
  {
    id: '2.4.9',
    name: 'Linkzweck (reiner Link)',
    level: 'AAA',
    conformance: 'partially-supports',
    remarks:
      'Einige Links sind nur aus ihrem Zusammenhang verständlich, zum Beispiel der Link „Stellungnahme“ im Artikel über Overlay-Tools.',
  },
  {
    id: '2.4.10',
    name: 'Abschnittsüberschriften',
    level: 'AAA',
    conformance: 'supports',
    remarks: 'Überschriften gliedern die Inhalte jeder Seite.',
  },
  {
    id: '2.4.11',
    name: 'Fokus nicht verdeckt (Minimum)',
    level: 'AA',
    conformance: 'supports',
    remarks: 'Kein Inhalt verdeckt das Element mit Fokus; die Kopfzeile scrollt mit der Seite.',
  },
  {
    id: '2.4.12',
    name: 'Fokus nicht verdeckt (erweitert)',
    level: 'AAA',
    conformance: 'supports',
    remarks: 'Kein Inhalt verdeckt das Element mit Fokus, auch nicht teilweise.',
  },
  {
    id: '2.4.13',
    name: 'Fokus-Aussehen',
    level: 'AAA',
    conformance: 'supports',
    remarks:
      'Der Fokusrahmen ist mindestens 2 CSS-Pixel dick und hebt sich mit mindestens 3:1 vom Zustand ohne Fokus ab.',
  },
  {
    id: '2.5.1',
    name: 'Zeigergesten',
    level: 'A',
    conformance: 'not-applicable',
    remarks: 'Keine Funktion erfordert Gesten mit mehreren Fingern oder entlang eines Pfades.',
  },
  {
    id: '2.5.2',
    name: 'Zeigeraufhebung',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Links und Schaltflächen lösen erst beim Loslassen aus. Ein Tippen außerhalb des geöffneten Menüs schließt es schon beim Berühren; es lässt sich sofort wieder öffnen.',
  },
  {
    id: '2.5.3',
    name: 'Beschriftung im Namen',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Der zugängliche Name jedes Bedienelements enthält seine sichtbare Beschriftung, auch bei den Abzeichen der App-Stores.',
  },
  {
    id: '2.5.4',
    name: 'Auslösen durch Bewegung',
    level: 'A',
    conformance: 'not-applicable',
    remarks: 'Keine Funktion wird durch Bewegen oder Schütteln des Geräts ausgelöst.',
  },
  {
    id: '2.5.5',
    name: 'Zielgröße (erweitert)',
    level: 'AAA',
    conformance: 'partially-supports',
    remarks:
      'Die meisten Bedienelemente sind mindestens 44 × 44 CSS-Pixel groß. Kleiner sind die Links in der Tabelle des Anbietervergleichs und die Formularfelder im Mitgliedsantrag (PDF). Links im Fließtext sind ausgenommen.',
  },
  {
    id: '2.5.6',
    name: 'Gleichzeitig verfügbare Eingabemechanismen',
    level: 'AAA',
    conformance: 'supports',
    remarks:
      'Die Website schränkt die Art der Eingabe nicht ein; Maus, Touch, Tastatur und Stift lassen sich jederzeit wechseln.',
  },
  {
    id: '2.5.7',
    name: 'Ziehbewegungen',
    level: 'AA',
    conformance: 'not-applicable',
    remarks: 'Keine Funktion erfordert Ziehbewegungen.',
  },
  {
    id: '2.5.8',
    name: 'Zielgröße (Minimum)',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Bedienelemente sind mindestens 24 × 24 CSS-Pixel groß oder haben genug Abstand zueinander, so auch die beiden Kästchen im Mitgliedsantrag (PDF). Links im Fließtext sind ausgenommen.',
  },
  {
    id: '3.1.1',
    name: 'Sprache der Seite',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Jede Seite, der Mitgliedsantrag und die Satzung (PDF) sind als deutschsprachig ausgezeichnet.',
  },
  {
    id: '3.1.2',
    name: 'Sprache von Teilen',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Die Seiten enthalten keine Passagen in anderen Sprachen, nur englische Eigennamen und Fachbegriffe wie „Web Content Accessibility Guidelines“, die nicht ausgezeichnet werden müssen.',
  },
  {
    id: '3.1.3',
    name: 'Ungewöhnliche Wörter',
    level: 'AAA',
    conformance: 'partially-supports',
    remarks:
      'Viele Fachbegriffe sind im Text erklärt, aber nicht alle, zum Beispiel „Crawler“ im Anbietervergleich.',
  },
  {
    id: '3.1.4',
    name: 'Abkürzungen',
    level: 'AAA',
    conformance: 'partially-supports',
    remarks:
      'Viele Abkürzungen sind ausgeschrieben, aber nicht alle, zum Beispiel „WCAG“ und „URL“ im Anbietervergleich.',
  },
  {
    id: '3.1.5',
    name: 'Leseniveau',
    level: 'AAA',
    conformance: 'does-not-support',
    remarks:
      'Viele Texte erfordern eine Lesefähigkeit über dem Niveau der Sekundarstufe I. Eine Fassung in Leichter Sprache gibt es noch nicht.',
  },
  {
    id: '3.1.6',
    name: 'Aussprache',
    level: 'AAA',
    conformance: 'not-applicable',
    remarks: 'Uns ist kein Wort bekannt, dessen Bedeutung ohne seine Aussprache unklar bliebe.',
  },
  {
    id: '3.2.1',
    name: 'Bei Fokus',
    level: 'A',
    conformance: 'supports',
    remarks: 'Kein Element ändert den Kontext, wenn es den Fokus erhält.',
  },
  {
    id: '3.2.2',
    name: 'Bei Eingabe',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Eingaben in die Felder des Mitgliedsantrags (PDF) ändern den Kontext nicht. Die Webseiten haben keine Eingabefelder.',
  },
  {
    id: '3.2.3',
    name: 'Konsistente Navigation',
    level: 'AA',
    conformance: 'supports',
    remarks: 'Kopfzeile, Navigation und Fußzeile stehen auf jeder Seite in derselben Reihenfolge.',
  },
  {
    id: '3.2.4',
    name: 'Konsistente Erkennung',
    level: 'AA',
    conformance: 'supports',
    remarks: 'Gleiche Funktionen haben auf allen Seiten gleiche Namen.',
  },
  {
    id: '3.2.5',
    name: 'Änderung auf Anfrage',
    level: 'AAA',
    conformance: 'supports',
    remarks: 'Der Kontext ändert sich nur auf Anfrage. Alle Links öffnen sich im selben Fenster.',
  },
  {
    id: '3.2.6',
    name: 'Konsistente Hilfe',
    level: 'A',
    conformance: 'supports',
    remarks:
      'E-Mail-Adresse und Telefonnummer des Vereins stehen auf jeder Seite an derselben Stelle in der Fußzeile.',
  },
  {
    id: '3.3.1',
    name: 'Fehlererkennung',
    level: 'A',
    conformance: 'not-applicable',
    remarks:
      'Die Webseiten haben keine Formulare, und der Mitgliedsantrag (PDF) prüft Eingaben nicht automatisch.',
  },
  {
    id: '3.3.2',
    name: 'Beschriftungen oder Anweisungen',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Die Felder des Mitgliedsantrags (PDF) haben sichtbare Beschriftungen und Kurzinfos, die diese Beschriftungen enthalten. Die Pflichtangaben sind gekennzeichnet.',
  },
  {
    id: '3.3.3',
    name: 'Fehlerempfehlung',
    level: 'AA',
    conformance: 'not-applicable',
    remarks:
      'Die Webseiten haben keine Formulare, und der Mitgliedsantrag (PDF) prüft Eingaben nicht automatisch.',
  },
  {
    id: '3.3.4',
    name: 'Fehlervermeidung (rechtliche, finanzielle, Daten)',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Der Mitgliedsantrag (PDF) wird nicht online abgeschickt. Du prüfst ihn, bevor du ihn unterschreibst und an uns schickst.',
  },
  {
    id: '3.3.5',
    name: 'Hilfe',
    level: 'AAA',
    conformance: 'supports',
    remarks:
      'Der Mitgliedsantrag (PDF) erklärt seine Abschnitte, und jedes Feld hat eine Kurzinfo. Bei Fragen hilft der Verein per E-Mail und Telefon.',
  },
  {
    id: '3.3.6',
    name: 'Fehlervermeidung (alle)',
    level: 'AAA',
    conformance: 'supports',
    remarks:
      'Der Mitgliedsantrag (PDF) wird nicht online abgeschickt. Du prüfst ihn, bevor du ihn an uns schickst.',
  },
  {
    id: '3.3.7',
    name: 'Redundante Eingabe',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Im Mitgliedsantrag (PDF) trägst du Ort und Datum nur einmal ein. Sie gelten dann für den Antrag, die Einwilligung und das SEPA-Lastschriftmandat. Die Webseiten haben keine Formulare.',
  },
  {
    id: '3.3.8',
    name: 'Barrierefreie Authentifizierung (Minimum)',
    level: 'AA',
    conformance: 'not-applicable',
    remarks:
      'Die Website hat keine Anmeldung. Der Link „Login“ führt zum Mitgliederbereich bei Microsoft, für den ein eigener Konformitätsbericht gilt.',
  },
  {
    id: '3.3.9',
    name: 'Barrierefreie Authentifizierung (erweitert)',
    level: 'AAA',
    conformance: 'not-applicable',
    remarks: 'Die Website hat keine Anmeldung.',
  },
  {
    id: '4.1.1',
    name: 'Syntaxanalyse',
    level: 'A',
    conformance: 'supports',
    remarks:
      'In WCAG 2.2 entfallen. Für WCAG 2.0 und 2.1 gilt das Kriterium bei HTML nach einer Korrektur des W3C stets als erfüllt.',
  },
  {
    id: '4.1.2',
    name: 'Name, Rolle, Wert',
    level: 'A',
    conformance: 'supports',
    remarks:
      'Alle Bedienelemente sind Standardelemente von HTML, und die Menüschaltfläche teilt mit, ob das Menü geöffnet ist. Die Formularfelder des Mitgliedsantrags (PDF) haben Namen und Rollen.',
  },
  {
    id: '4.1.3',
    name: 'Statusmeldungen',
    level: 'AA',
    conformance: 'supports',
    remarks:
      'Nach einem Seitenwechsel ohne Neuladen sagen Screenreader den Titel der neuen Seite an.',
  },
]

/**
 * Ratings of the clauses of EN 301 549 V3.2.1 in their order: the functional performance
 * statements of clause 4 one by one and the other clauses as a whole. Clauses 9 and 10 take over
 * the success criteria of WCAG 2.1 of levels A and AA, which {@link WCAG_RESULTS} rates one by one.
 */
export const EN_301_549_RESULTS: readonly CriterionResult[] = [
  {
    id: '4.2.1',
    name: 'Nutzung ohne Sehvermögen',
    conformance: 'partially-supports',
    remarks:
      'Die Webseiten sind für Screenreader ausgezeichnet und mit der Tastatur bedienbar. Mitgliedsantrag und Satzung (PDF) sind getaggt. Der Antrag verlangt aber Unterschriften von Hand.',
  },
  {
    id: '4.2.2',
    name: 'Nutzung mit eingeschränktem Sehvermögen',
    conformance: 'supports',
    remarks:
      'Text hat einen Kontrast von mindestens 7:1, lässt sich auf das Vierfache vergrößern, ohne seitlich zu scrollen, und folgt dem hellen oder dunklen Modus des Systems.',
  },
  {
    id: '4.2.3',
    name: 'Nutzung ohne Farbwahrnehmung',
    conformance: 'supports',
    remarks: 'Informationen werden nie allein durch Farbe vermittelt.',
  },
  {
    id: '4.2.4',
    name: 'Nutzung ohne Hörvermögen',
    conformance: 'supports',
    remarks:
      'Die Website enthält keine Audioinhalte, und der Verein ist per E-Mail und Post erreichbar.',
  },
  {
    id: '4.2.5',
    name: 'Nutzung mit eingeschränktem Hörvermögen',
    conformance: 'supports',
    remarks:
      'Die Website enthält keine Audioinhalte, und der Verein ist per E-Mail und Post erreichbar.',
  },
  {
    id: '4.2.6',
    name: 'Nutzung ohne oder mit eingeschränkter Sprechfähigkeit',
    conformance: 'supports',
    remarks: 'Keine Funktion erfordert Sprache, und der Verein ist schriftlich erreichbar.',
  },
  {
    id: '4.2.7',
    name: 'Nutzung mit eingeschränkter Handhabung oder Kraft',
    conformance: 'partially-supports',
    remarks:
      'Alles ist mit der Tastatur und ohne Zeitbegrenzung bedienbar. Die Links in der Tabelle des Anbietervergleichs und die Formularfelder im Mitgliedsantrag (PDF) sind kleiner als 44 × 44 CSS-Pixel, und der Antrag verlangt Unterschriften von Hand.',
  },
  {
    id: '4.2.8',
    name: 'Nutzung mit eingeschränkter Reichweite',
    conformance: 'not-applicable',
    remarks: 'Die Anforderung betrifft Geräte, die aufgestellt oder eingebaut werden.',
  },
  {
    id: '4.2.9',
    name: 'Minimierung der Auslöser photosensitiver Anfälle',
    conformance: 'supports',
    remarks: 'Nichts auf der Website blitzt.',
  },
  {
    id: '4.2.10',
    name: 'Nutzung mit eingeschränkten kognitiven, sprachlichen oder Lernfähigkeiten',
    conformance: 'partially-supports',
    remarks:
      'Die Seiten sind klar gegliedert, die Navigation bleibt gleich, und es gibt keine Zeitbegrenzungen. Viele Texte sind aber schwer zu lesen, und eine Fassung in Leichter Sprache fehlt.',
  },
  {
    id: '4.2.11',
    name: 'Privatsphäre',
    conformance: 'supports',
    remarks: 'Die Website erkennt keine Hilfsmittel und speichert keine Daten über ihre Nutzung.',
  },
  {
    id: '5',
    name: 'Allgemeine Anforderungen',
    conformance: 'not-applicable',
    remarks:
      'Die Website hat keine geschlossene Funktionalität, keine biometrischen Verfahren und keine Bedienelemente aus Hardware.',
  },
  {
    id: '6',
    name: 'IKT mit Zwei-Wege-Sprachkommunikation',
    conformance: 'not-applicable',
    remarks: 'Die Website bietet keine Sprachkommunikation.',
  },
  {
    id: '7',
    name: 'IKT mit Videofähigkeiten',
    conformance: 'not-applicable',
    remarks: 'Die Website enthält keine Videos.',
  },
  {
    id: '8',
    name: 'Hardware',
    conformance: 'not-applicable',
    remarks: 'Die Website ist keine Hardware.',
  },
  {
    id: '9',
    name: 'Web',
    conformance: 'supports',
    remarks:
      'Die Webseiten erfüllen alle Anforderungen dieses Kapitels. Sie entsprechen den Erfolgskriterien der Stufen A und AA in den Tabellen 1 und 2.',
  },
  {
    id: '10',
    name: 'Nicht-Web-Dokumente',
    conformance: 'supports',
    remarks:
      'Der Mitgliedsantrag (PDF) erfüllt die Anforderungen dieses Kapitels: Er hat einen Dokumenttitel, ist getaggt und als deutschsprachig ausgezeichnet, sein Logo hat einen Alternativtext, und alle Formularfelder sind getaggt und nach ihren Beschriftungen benannt. Die Satzung (PDF) hat einen Dokumenttitel, ist getaggt und als deutschsprachig ausgezeichnet, und ihr Logo hat einen Alternativtext.',
  },
  {
    id: '11',
    name: 'Software',
    conformance: 'not-applicable',
    remarks: 'Die Website ist Webinhalt und fällt unter Kapitel 9.',
  },
  {
    id: '12.1.1',
    name: 'Barrierefreiheits- und Kompatibilitätsmerkmale',
    conformance: 'supports',
    remarks:
      'Die Erklärung zur Barrierefreiheit und dieser Bericht beschreiben, wie barrierefrei die Website ist.',
  },
  {
    id: '12.1.2',
    name: 'Barrierefreie Dokumentation',
    conformance: 'supports',
    remarks: 'Die Erklärung zur Barrierefreiheit und dieser Bericht sind barrierefreie Webseiten.',
  },
  {
    id: '12.2.2',
    name: 'Informationen über Barrierefreiheits- und Kompatibilitätsmerkmale',
    conformance: 'supports',
    remarks:
      'Der Verein beantwortet Fragen zur Barrierefreiheit der Website per E-Mail, Telefon und Post.',
  },
  {
    id: '12.2.3',
    name: 'Effektive Kommunikation',
    conformance: 'supports',
    remarks:
      'Der Verein ist per E-Mail, Telefon und Post erreichbar, sodass jede Person einen passenden Weg wählen kann.',
  },
  {
    id: '12.2.4',
    name: 'Barrierefreie Dokumentation',
    conformance: 'supports',
    remarks: 'Informationen zur Barrierefreiheit stehen auf barrierefreien Webseiten.',
  },
  {
    id: '13',
    name: 'IKT mit Zugang zu Relay- oder Notrufdiensten',
    conformance: 'not-applicable',
    remarks: 'Die Website bietet keine Relay- oder Notrufdienste.',
  },
]
