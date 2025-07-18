<script setup lang="ts">
import { RouterView } from 'vue-router'

import BaseLayout from './components/layout/BaseLayoutComponent.vue'
import Header from './components/HeaderComponent.vue'
import Footer from './components/FooterComponent.vue'
</script>

<template>
  <BaseLayout>
    <Header />

    <div class="main-container">
      <main>
        <RouterView />
      </main>
    </div>

    <Footer />
  </BaseLayout>
</template>
