<template>
  <section class="intro">
    <header>
      <h1 aria-describedby="intro-subtitle">Wir geben digitaler Inklusion eine Stimme</h1>
      <p id="intro-subtitle" class="subtitle">Inklusion beginnt online</p>
    </header>
  </section>
  <div class="blue-bar">
    <section class="what-drives-us">
      <div class="content">
        <header>
          <h2>Unser Antrieb</h2>
          <strong>
            Wir setzen uns ein f&uuml;r Verst&auml;ndlichkeit, Zug&auml;nglichkeit und echte
            digitale Inklusion.
          </strong>
        </header>
        <p>
          <em>Digitale Barrierefreiheit&nbsp;e.V.</em> setzt sich mit voller &Uuml;berzeugung
          daf&uuml;r ein, dass alle Menschen Zugang zur digitalen Welt erhalten: unabh&auml;ngig von
          k&ouml;rperlichen, kognitiven oder technischen Einschr&auml;nkungen.
        </p>
        <p>
          Unsere Vision ist eine Gesellschaft, in der niemand an digitalen Barrieren scheitert. Wir
          k&auml;mpfen f&uuml;r Verst&auml;ndlichkeit, Zug&auml;nglichkeit und Inklusion
          &uuml;berall dort, wo digitale Angebote zum Alltag geh&ouml;ren: in Beh&ouml;rden,
          Unternehmen, Bildung, Kultur und Kommunikation.
        </p>
        <p>
          Gegr&uuml;ndet im Januar 2025, bereiten wir aktuell die ersten Projekte und Aktionen vor.
          Hier entsteht eine Plattform f&uuml;r Austausch, Aufkl&auml;rung und Ver&auml;nderung.
          Offen f&uuml;r alle, die sich f&uuml;r eine faire, inklusive digitale Zukunft einsetzen
          m&ouml;chten.
        </p>
      </div>
      <aside>
        <img
          src="@/assets/images/home/inklusion.webp"
          alt="Symbolbild: Zwei Hände umfassen bunte Spielsteine, die Menschen symbolisieren."
        />
      </aside>
    </section>
  </div>
  <!--<section class="welcome">
    <h2>Herzlich Willkommen</h2>
    <p>
      Wir begr&uuml;&szlig;en dich herzlich auf der Website des Vereins Digitale Barrierefreiheit
      e.V.
    </p>
    <p>
      Wir haben uns zum Ziel gesetzt, die digitale Barrierefreiheit in Deutschland zu f&ouml;rdern
      und somit alle Menschen zu inkludieren, auch wenn diese Einschr&auml;nkungen haben. Dies macht
      die Nutzung der digitalen Welt, die eine immer zentralere Bedeutung einnimmt, f&uuml;r uns
      alle deutlich leichter.
    </p>
    <p>
      Der Verein wurde im Januar 2025 gegr&uuml;ndet. Die ersten Aktivit&auml;ten sind in
      Vorbereitung, wir werden hier in K&uuml;rze dar&uuml;ber informieren.
    </p>
  </section>-->
</template>

<style scroped>
@reference "../assets/main.css";

.intro {
  @apply -mt-30 pt-30 min-h-300 bg-[url('@/assets/images/home/keyvisual.webp')] dark:bg-[url('@/assets/images/home/keyvisual-dark.webp')] bg-cover bg-center bg-no-repeat;
}

.intro header {
  @apply screen-centered flex flex-col-reverse gap-4 pl-9 pt-9;
}

.intro header h1 {
  @apply text-8xl font-bold leading-relaxed text-sky-800;
  @apply dark:text-white dark:[text-shadow:-3px_-3px_0_#000,3px_-3px_0_#000,-3px_3px_0_#000,3px_3px_0_#000];
}

.intro header .subtitle {
  @apply text-2xl font-bold text-sky-800;
  @apply dark:text-white;
}

.blue-bar {
  @apply bg-sky-900 text-white;
}

.what-drives-us {
  @apply screen-centered pl-9 py-25 flex gap-10;
}

.what-drives-us header h2 {
  @apply text-6xl font-bold my-5;
}

.what-drives-us header strong {
  @apply text-2xl font-bold my-5;
}

.what-drives-us .content p {
  @apply my-5 leading-loose;
}

.what-drives-us .content em {
  @apply font-bold not-italic;
}

.welcome {
  @apply screen-centered my-5 pl-9;
}
</style>
