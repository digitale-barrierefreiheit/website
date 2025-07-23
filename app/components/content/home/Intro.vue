<template>
  <section class="intro">
    <header>
      <h1 aria-describedby="intro-subtitle">Wir geben digitaler Inklusion eine Stimme</h1>
      <p id="intro-subtitle" class="subtitle">Inklusion beginnt online</p>
    </header>
  </section>
</template>

<style scroped>
@reference "../../../assets/css/main.css";

.intro {
  @apply -mt-60 pt-50 min-h-300 bg-[url('@/assets/images/home/keyvisual.webp')] dark:bg-[url('@/assets/images/home/keyvisual-dark.webp')] bg-cover bg-center bg-no-repeat;
}

.intro header {
  @apply screen-centered flex flex-col-reverse gap-4 pl-9 pt-9;
}

.intro header h1 {
  @apply text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-normal md:leading-relaxed text-sky-800;
  @apply dark:text-white dark:[text-shadow:-3px_-3px_0_#000,3px_-3px_0_#000,-3px_3px_0_#000,3px_3px_0_#000];
}

.intro header .subtitle {
  @apply text-2xl font-bold text-sky-800;
  @apply dark:text-white;
}
</style>
