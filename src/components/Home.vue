<template>
  <section class="intro">
    <header>
      <h1 aria-describedby="intro-subtitle">Wir geben digitaler Inklusion eine Stimme</h1>
      <p id="intro-subtitle" class="subtitle">Inklusion beginnt online</p>
    </header>
  </section>
  <section class="welcome">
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
  </section>
</template>

<style scroped>
@reference "../assets/main.css";

.intro {
  @apply -mt-30 pt-30 min-h-300 bg-[url('@/assets/images/home/keyvisual.webp')] bg-cover bg-center bg-no-repeat;
}

.intro header {
  @apply screen-centered flex flex-col-reverse gap-4 pl-9 pt-9;
}

.intro header h1 {
  @apply text-8xl font-bold leading-relaxed text-sky-800;
}

.intro header .subtitle {
  @apply text-2xl font-bold text-sky-800;
}

.welcome {
  @apply screen-centered my-5;
}
</style>
