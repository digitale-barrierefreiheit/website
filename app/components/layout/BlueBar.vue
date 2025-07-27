<template>
  <div class="blue-bar">
    <slot></slot>
  </div>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.blue-bar {
  @apply bg-sky-900 dark:bg-sky-950 text-white;
  @apply print:bg-transparent print:text-black;
}
</style>
