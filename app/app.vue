<script lang="ts" setup>
import BaseLayout from '~/components/layout/BaseLayout.vue'
import Header from '~/components/layout/Header.vue'
import Main from '~/components/layout/Main.vue'
import Footer from '~/components/layout/Footer.vue'
</script>

<template>
  <BaseLayout>
    <template #header>
      <Header />
    </template>
    <template #main>
      <Main />
    </template>
    <template #footer>
      <Footer />
    </template>
  </BaseLayout>
</template>
