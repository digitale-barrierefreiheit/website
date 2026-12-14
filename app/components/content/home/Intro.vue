<template>
  <section class="intro">
    <header>
      <h1 aria-describedby="intro-subtitle">Wir geben digitaler Inklusion eine Stimme</h1>
      <p id="intro-subtitle" class="subtitle">Inklusion beginnt online</p>
    </header>
  </section>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.intro {
  @apply -mt-60 pt-50 min-h-300 bg-cover bg-center bg-no-repeat;
  @apply print:m-0 print:p-0 print:h-auto print:min-h-0 print:bg-transparent;
  background-image: url('@/assets/images/home/keyvisual.webp');

  @variant dark {
    background-image: url('@/assets/images/home/keyvisual-dark.webp');
  }
}

.intro header {
  @apply screen-centered flex flex-col-reverse gap-4 px-gutter pt-9;
}

.intro header h1 {
  @apply text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-normal md:leading-relaxed;
  @apply text-brand-blue-dark text-halo-white;
  @apply dark:text-white dark:text-halo-black;
}

.intro header .subtitle {
  @apply m-0 text-2xl font-bold text-brand-blue-dark text-halo-white;
  @apply dark:text-white dark:text-halo-black;
}
</style>
