<script lang="ts" setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <header>
    <!--<div class="logo">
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
    </nav> -->
    <div id="desktop-header">
      <div class="bar-wrap">
        <div class="bar">
          <div class="header-wrap">
            <div class="header-row">
              <div class="section">
                <div class="logo" itemtype="https://schema.org/Organization" itemscope="itemscope">
                  <a href="https://digitalebarrierefreiheit.org/" class="custom-logo-link" rel="home" aria-current="page">
                    <img src="https://digitalebarrierefreiheit.org/wp-content/uploads/2025/07/logo_digitalebarrierefreiheit_.svg" class="custom-logo" alt="Logo des Vereins Digitale Barrierefreiheit e.V." decoding="async" fetchpriority="high">
                  </a>
                </div>
              </div>
              <div class="section end">
                <nav aria-label="Primäre Website-Navigation" itemtype="https://schema.org/SiteNavigationElement" itemscope="itemscope">
                  <ul>
                    <li>
                      <RouterLink to="/">Der Verein</RouterLink>
                    </li>
                    <li>
                      <RouterLink to="/kb">Wissenswertes</RouterLink>
                    </li>
                    <li class="button">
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<style scoped>
@reference "tailwindcss";

header {
  @apply block bg-white;
}

.bar-wrap {
  @apply relative;
}

.bar {
  @apply mx-auto;
}

.header-wrap {
  @apply grid mx-auto px-5 min-h-14 max-w-7xl content-center;
}

.header-row {
  @apply grid grid-cols-[auto_auto] items-center gap-5 wrap-anywhere;
}

.header-row .section {
  @apply flex flex-nowrap items-center h-full;
}

.header-row .section.end {
  @apply justify-end;
}

.logo {
  @apply inline-flex align-middle items-center p-4;
}

.logo img {
  @apply max-w-50 w-50 border-0 align-middle;
}

nav {
  @apply block h-full m-0 inline-flex mt-4;
}

nav ul {
  @apply relative flex self-center flex-wrap list-none align-baseline;
}

nav ul li {
  @apply flex justify-center flex-col px-4 my-4;
}

nav ul li a {
  @apply no-underline my-2 leading-8;
}

header nav ul li .router-link-active {
  @apply border-b-2 border-blue-500;
}

nav ul li.button {
  @apply bg-blue-500 text-white;
}

nav ul li.button a {
  @apply text-white;
}

</style>
