<script lang="ts" setup>
/**
 * Introduction at the top of the home page: the slogan of the association with its motto over the
 * key visual, and an invitation to become a member. The key visual reaches up behind the header
 * of the website.
 */
import MembershipApplicationLink from '~/components/content/common/MembershipApplicationLink.vue'
</script>

<template>
  <header class="intro">
    <div class="intro-content">
      <hgroup>
        <p class="motto">Inklusion beginnt online</p>
        <h1>Wir geben digitaler Inklusion eine Stimme</h1>
      </hgroup>
      <MembershipApplicationLink />
    </div>
  </header>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.intro {
  @apply -mt-30 bg-cover bg-[center_30%] bg-no-repeat;
  @apply dark:bg-top;
  @apply print:mt-0 print:bg-none;
  background-image: url('@/assets/images/home/keyvisual.webp');

  @variant dark {
    background-image: url('@/assets/images/home/keyvisual-dark.webp');
  }
}

.intro-content {
  @apply screen-centered flex flex-col items-start gap-8 px-gutter pt-38 pb-56 sm:pb-72 lg:pb-80;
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
  @apply m-0 text-4xl sm:text-6xl lg:text-7xl text-brand-blue-dark text-halo-white;
  @apply dark:text-white dark:text-halo-black;
  @apply print:text-no-outline;
}
</style>
