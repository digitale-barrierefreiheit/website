<script lang="ts" setup>
import { RouterLink } from 'vue-router'
</script>

<template>
  <header>
    <div class="bar-wrap">
      <div class="bar">
        <div class="header-wrap">
          <div class="header-row">
            <div class="section">
              <div class="logo" itemtype="https://schema.org/Organization" itemscope="true">
                <a href="/" class="custom-logo-link" rel="home" aria-current="page">
                  <img
                    src="https://digitalebarrierefreiheit.org/wp-content/uploads/2025/07/logo_digitalebarrierefreiheit_.svg"
                    class="custom-logo"
                    alt="Logo des Vereins Digitale Barrierefreiheit e.V."
                    decoding="async"
                    fetchpriority="high"
                  />
                </a>
              </div>
            </div>
            <input type="checkbox" id="mobile-menu-toggle" class="peer hidden" />
            <div class="section end lg:hidden">
              <label for="mobile-menu-toggle" class="hamburger-button">
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
                <span class="hamburger-line"></span>
              </label>
            </div>
            <div class="section end mobile-nav-container">
              <nav
                aria-label="Primäre Website-Navigation"
                itemtype="https://schema.org/SiteNavigationElement"
                itemscope="true"
              >
                <ul>
                  <li>
                    <RouterLink to="/">Der Verein</RouterLink>
                  </li>
                  <li>
                    <RouterLink to="/kb">Wissenswertes</RouterLink>
                  </li>
                  <li class="button">
                    <!--<a
                      href="https://forms.microsoft.com/Pages/ResponsePage.aspx?id=hMsVrIyAaUO-QDXR3394JG6n0dqFdjxBt6VUfx2tpABUNElPNTgwUzk0MEZZNThIRFdVUVA0SlBZTC4u"
                    >-->
                    <a href="/files/mitgliedsantrag.pdf">Mitglied werden</a>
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
  </header>
</template>

<style scoped>
@reference "../assets/main.css";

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
  @apply grid screen-centered px-5 min-h-30 content-center;
}

.header-row {
  @apply flex items-center justify-between gap-5 wrap-anywhere;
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
  @apply inline-flex h-full m-0 mt-4;
  @apply w-full lg:w-auto;
}

nav ul {
  @apply relative flex self-start lg:self-center flex-wrap list-none align-baseline;
  @apply flex-col lg:flex-row;
  @apply bg-white dark:bg-gray-900 lg:bg-transparent;
  @apply w-full lg:w-auto;
}

nav ul li {
  @apply flex justify-center flex-col px-4 my-4;
}

nav ul li a {
  @apply no-underline my-2 leading-8 text-sky-900 dark:text-white;
}

header nav ul li .router-link-active {
  @apply border-b-3 border-sky-900 dark:border-white;
}

nav ul li.button {
  @apply bg-sky-900 dark:bg-sky-950 dark:border-2 dark:border-white text-white mx-2;
}

nav ul li.button a {
  @apply text-white;
}

.hamburger-button {
  @apply flex flex-col justify-center items-center w-8 h-8 cursor-pointer p-1;
  @apply lg:hidden;
}

.hamburger-line {
  @apply w-6 h-0.5 bg-sky-900 dark:bg-white mb-1 last:mb-0 transition-all duration-300 ease-in-out;
}

.peer:checked ~ .section .hamburger-button .hamburger-line:nth-child(1) {
  @apply rotate-45 translate-y-1.5;
}

.peer:checked ~ .section .hamburger-button .hamburger-line:nth-child(2) {
  @apply opacity-0;
}

.peer:checked ~ .section .hamburger-button .hamburger-line:nth-child(3) {
  @apply -rotate-45 -translate-y-1.5;
}

#mobile-menu-toggle {
  @apply z-900;
}

.header-row .section.mobile-nav-container {
  @apply hidden peer-checked:flex peer-checked:flex-col lg:flex lg:relative;
  @apply peer-checked:absolute peer-checked:top-25 peer-checked:left-0 peer-checked:bottom-0 peer-checked:mb-0 peer-checked:w-full peer-checked:min-h-[100vh] peer-checked:m-0 peer-checked:items-stretch lg:w-auto lg:top-auto;
  @apply bg-white dark:bg-gray-900 lg:bg-transparent;
  @apply shadow-lg lg:shadow-none;
  @apply z-500;
}
</style>
