<template>
  <section>
    <h1>Wissenswertes</h1>
    <nav>
      <ul>
        <li><RouterLink to="/kb/accessibility">&Uuml;ber Barrierefreiheit</RouterLink></li>
        <li>
          <RouterLink to="/kb/overlay-tools">Overlay-Tools sind keine L&ouml;sung</RouterLink>
        </li>
        <li>
          <RouterLink to="/kb/accessibility-providers"
            >Websites nachhaltig barrierefrei machen (inklusive Anbietervergleich)</RouterLink
          >
        </li>
      </ul>
    </nav>
  </section>
</template>

<style scoped>
@reference "../assets/main.css";

section {
  @apply screen-centered px-9;
}

nav a {
  @apply underline;
}
</style>
