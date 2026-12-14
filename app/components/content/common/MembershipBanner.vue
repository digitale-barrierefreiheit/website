<script lang="ts" setup>
import BlueBar from '~/components/layout/BlueBar.vue'
import Content from '~/components/layout/Content.vue'
</script>

<template>
  <aside>
    <BlueBar>
      <Content class="membership-banner">
        <p>Werde Teil der Bewegung!</p>
        <p>
          <strong
            >Jeder Beitrag st&auml;rkt unsere Arbeit für digitale Inklusion in Deutschland.</strong
          >
        </p>
        <a role="button" class="button" href="/files/mitgliedsantrag.pdf">Mitglied werden</a>
      </Content>
    </BlueBar>
  </aside>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

.membership-banner {
  @apply py-20 flex flex-col items-center gap-5;
  @apply print:hidden;
}

p {
  @apply text-lg font-bold leading-relaxed text-center;
}

strong {
  @apply text-3xl sm:text-5xl leading-relaxed;
}

.button {
  @apply block text-sky-800 dark:text-white text-center border-1 bg-white dark:bg-black dark:border-2 dark:border-white py-3 px-7 font-bold;
}
</style>
