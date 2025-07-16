<script setup lang="ts">
import { RouterView } from 'vue-router'

import Header from './components/HeaderComponent.vue'
import Footer from './components/FooterComponent.vue'
</script>

<template>
  <Header />

  <div class="main-container">
    <main>
      <RouterView />
    </main>
  </div>

  <Footer />
</template>

<style scoped>
@reference "./assets/main.css";

/**div.main-container {
  @apply bg-white text-black w-full m-0 pt-7 pb-11;
}

main {
  @apply mx-auto max-w-screen-md;
}**/
</style>
