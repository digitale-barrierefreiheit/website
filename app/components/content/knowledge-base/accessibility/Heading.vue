<template>
  <div class="header-image">
    <header>
      <h1>Barrierefreiheit</h1>
    </header>
  </div>
</template>

<style scoped>
@reference '../../../../assets/css/main.css';

.header-image {
  @apply bg-black bg-auto bg-no-repeat bg-center;
  @apply block min-h-100 sm:min-h-110 md:min-h-120 lg:min-h-130 xl:min-h-140 2xl:min-h-150 bg-size-[auto_175%];
  @apply print:min-h-auto print:h-auto print:bg-transparent;
  background-image: url('@/assets/images/kb/accessibility/vielfalt.webp');
}

header {
  @apply screen-centered px-gutter;
}

h1 {
  @apply pt-10 text-white text-outline-3-black;
  @apply print:p-0 print:text-no-outline print:text-black;
}
</style>
