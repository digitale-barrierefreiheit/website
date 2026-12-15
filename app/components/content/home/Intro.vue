<script lang="ts" setup>
/**
 * Introduction at the top of the home page: the slogan of the association with its motto, large over
 * the key visual, which shows its paper figures in full and reaches up behind the header of the
 * website.
 */
</script>

<template>
  <header class="intro">
    <div class="intro-content">
      <hgroup>
        <p class="motto">Inklusion beginnt online</p>
        <h1>Wir geben digitaler Inklusion eine Stimme</h1>
      </hgroup>
    </div>
  </header>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.intro {
  @apply -mt-30 min-h-[clamp(36rem,66.67vw,75rem)] bg-cover bg-[center_30%] bg-no-repeat;
  @apply dark:bg-top;
  @apply print:mt-0 print:min-h-0 print:bg-none;
  background-image: url('@/assets/images/home/keyvisual.webp');

  @variant dark {
    background-image: url('@/assets/images/home/keyvisual-dark.webp');
  }
}

.intro-content {
  @apply screen-centered px-gutter pt-38;
  @apply print:p-0;
}

.intro hgroup {
  @apply flex flex-col gap-3;
}

.intro .motto {
  @apply m-0 text-xl sm:text-2xl font-bold text-brand-blue-dark text-halo-white;
  @apply dark:text-white dark:text-halo-black;
  @apply print:text-no-outline;
}

.intro h1 {
  @apply m-0 text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-tight;
  @apply text-brand-blue-dark text-halo-white;
  @apply dark:text-white dark:text-halo-black;
  @apply print:text-no-outline;
}
</style>
