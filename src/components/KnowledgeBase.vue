<template>
  <h1>Wissenswertes</h1>
  <nav>
    <ul>
      <li><RouterLink to="/kb/accessibility">&Uuml;ber Barrierefreiheit</RouterLink></li>
      <li><RouterLink to="/kb/overlay-tools">Overlay-Tools sind keine L&ouml;sung</RouterLink></li>
      <li>
        <RouterLink to="/kb/accessibility-providers"
          >Websites nachhaltig barrierefrei machen (inklusive Anbietervergleich)</RouterLink
        >
      </li>
    </ul>
  </nav>
</template>

<style scoped>
nav a {
  @apply underline;
}
</style>
