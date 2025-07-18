<script setup lang="ts">
import BaseLayout from './components/layout/BaseLayoutComponent.vue'
import Header from './components/HeaderComponent.vue'
import Main from './components/layout/MainComponent.vue'
import Footer from './components/FooterComponent.vue'
</script>

<template>
  <BaseLayout>
    <Header />
    <Main id="main" />
    <Footer />
  </BaseLayout>
</template>
