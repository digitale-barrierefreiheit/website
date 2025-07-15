<script lang="ts" setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <header>
    <div class="logo">
      <img src="@/assets/site_logo.svg" alt="Digitale Barrierefreiheit e.V." />
    </div>
    <nav>
      <ul>
        <li>
          <RouterLink to="/">Der Verein</RouterLink>
        </li>
        <li>
          <RouterLink to="/kb">Wissenswertes</RouterLink>
        </li>
        <li>
          <a
            href="https://forms.microsoft.com/Pages/ResponsePage.aspx?id=hMsVrIyAaUO-QDXR3394JG6n0dqFdjxBt6VUfx2tpABUNElPNTgwUzk0MEZZNThIRFdVUVA0SlBZTC4u"
          >
            Mitglied werden
          </a>
        </li>
        <li>
          <a href="https://digitalebarrierefreiheit.sharepoint.com/">Login</a>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style>
@reference "tailwindcss";

header {
  @apply sticky left-0 top-0 right-0 w-full bg-gray-700 flex text-white items-center;
}

header .logo {
  @apply flex-1;
}

header .logo img {
  @apply h-10 m-1;
}

header nav {
  @apply flex-1;
}

header nav a {
  @apply text-white no-underline;
}

header nav ul {
  @apply flex;
}

header nav ul li {
  @apply p-2 whitespace-nowrap;
}

header nav ul li .router-link-active {
  @apply border-b-2 border-white;
}
</style>
