<template>
  <div class="blue-bar">
    <slot></slot>
  </div>
</template>

<style scoped>
@reference "../../assets/main.css";

.blue-bar {
  @apply bg-sky-900 text-white;
}
</style>
