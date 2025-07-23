<template>
  <section class="content">
    <slot></slot>
  </section>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.content {
  @apply screen-centered px-9 dark:text-white;
}
</style>
