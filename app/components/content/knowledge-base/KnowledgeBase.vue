<script lang="ts" setup>
import { NuxtLink } from '#components'
</script>

<template>
  <section>
    <h1>Wissenswertes</h1>
    <nav>
      <ul>
        <li><NuxtLink to="/kb/accessibility">&Uuml;ber Barrierefreiheit</NuxtLink></li>
        <li>
          <NuxtLink to="/kb/overlay-tools">Overlay-Tools sind keine L&ouml;sung</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/kb/accessibility-providers"
            >Websites nachhaltig barrierefrei machen (inklusive Anbietervergleich)</NuxtLink
          >
        </li>
      </ul>
    </nav>
  </section>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

section {
  @apply screen-centered px-9;
}

nav a {
  @apply underline;
}
</style>
