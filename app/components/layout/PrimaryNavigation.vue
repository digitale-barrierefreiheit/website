<script setup lang="ts">
/**
 * Primary navigation of the website. Wide screens show all its links in a row. On narrow screens a
 * menu button shows and hides the links if JavaScript runs; without JavaScript the links are always
 * shown. The open menu closes on Escape, when the focus or a tap leaves it and when a link is
 * followed.
 */
import { onBeforeUnmount, onMounted, ref, useId, useTemplateRef, watch } from 'vue'
import { NuxtLink } from '#components'
import { useRoute } from '#imports'
import navigation from '~/navigation'

/**
 * Whether the menu shows the links on narrow screens.
 */
const isMenuOpen = ref(false)

/**
 * ID of the list of links that the menu button shows and hides.
 */
const linkListId = useId()

/**
 * Navigation landmark with the menu button and the links.
 */
const navigationElement = useTemplateRef<HTMLElement>('navigationElement')

/**
 * Button that shows and hides the links on narrow screens.
 */
const menuButton = useTemplateRef<HTMLButtonElement>('menuButton')

/**
 * Current route of the website, whose change closes the menu.
 */
const route = useRoute()

/**
 * Shows the links if they are hidden and hides them if they are shown.
 */
function toggleMenu(): void {
  isMenuOpen.value = !isMenuOpen.value
}

/**
 * Hides the links on narrow screens.
 */
function closeMenu(): void {
  isMenuOpen.value = false
}

/**
 * Closes the open menu and moves the focus to the menu button, from where keyboard users opened
 * the menu.
 */
function closeMenuAndFocusButton(): void {
  if (isMenuOpen.value) {
    closeMenu()
    menuButton.value?.focus()
  }
}

/**
 * Closes the menu when the focus moves to an element outside of the navigation.
 *
 * @param event - Event of the element of the navigation that loses the focus.
 */
function closeMenuWhenFocusLeaves(event: FocusEvent): void {
  const newlyFocused = event.relatedTarget
  if (newlyFocused instanceof Node && !navigationElement.value?.contains(newlyFocused)) {
    closeMenu()
  }
}

/**
 * Closes the menu when the user taps or clicks outside of the navigation.
 *
 * @param event - Event of a pointer pressed anywhere on the page.
 */
function closeMenuOnPointerDownOutside(event: PointerEvent): void {
  if (event.target instanceof Node && !navigationElement.value?.contains(event.target)) {
    closeMenu()
  }
}

watch(() => route.fullPath, closeMenu)

onMounted(() => document.addEventListener('pointerdown', closeMenuOnPointerDownOutside))

onBeforeUnmount(() => document.removeEventListener('pointerdown', closeMenuOnPointerDownOutside))
</script>

<template>
  <nav
    ref="navigationElement"
    class="primary-navigation"
    aria-label="Hauptnavigation"
    itemtype="https://schema.org/SiteNavigationElement"
    itemscope
    @keydown.escape="closeMenuAndFocusButton"
    @focusout="closeMenuWhenFocusLeaves"
  >
    <button
      ref="menuButton"
      type="button"
      class="menu-button"
      :aria-expanded="isMenuOpen"
      :aria-controls="linkListId"
      @click="toggleMenu"
    >
      <svg class="menu-icon" viewBox="0 0 24 24" aria-hidden="true">
        <path v-if="isMenuOpen" d="M6 6l12 12M18 6 6 18" />
        <path v-else d="M4 6h16M4 12h16M4 18h16" />
      </svg>
      Men&uuml;
    </button>
    <ul :id="linkListId" class="navigation-links">
      <li
        v-for="entry in navigation"
        :key="entry.to"
        :class="{ 'call-to-action': entry.isCallToAction }"
      >
        <NuxtLink
          :to="entry.to"
          :external="entry.static || entry.external || false"
          @click="closeMenu"
          >{{ entry.name }}</NuxtLink
        >
      </li>
    </ul>
  </nav>
</template>

<style scoped>
@reference "../../assets/css/main.css";

.primary-navigation {
  @apply print:hidden;
}

.menu-button {
  @apply hidden items-center gap-1.5 min-h-11 min-w-11 px-2 border-2 border-transparent;
  @apply font-semibold text-brand-navy dark:text-white cursor-pointer;
}

.menu-icon {
  @apply size-6 fill-none stroke-current stroke-2;
  stroke-linecap: round;
}

.navigation-links {
  @apply flex flex-wrap items-center gap-x-2 gap-y-1 m-0 p-0 max-lg:pb-4 list-none;
}

.navigation-links a {
  @apply flex items-center min-h-11 min-w-11 px-3 no-underline text-brand-navy dark:text-white;
  @apply hover:underline;
}

.navigation-links a.router-link-active {
  @apply underline decoration-3 underline-offset-8;
}

.navigation-links .call-to-action a {
  @apply px-4 border-2 border-transparent;
  background-color: var(--color-call-to-action-background);
  color: var(--color-call-to-action-text);
}

@media (scripting: enabled) {
  .menu-button {
    @apply max-lg:inline-flex;
  }

  .menu-button[aria-expanded='false'] + .navigation-links {
    @apply max-lg:hidden;
  }

  .navigation-links {
    @apply max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:flex-col max-lg:items-stretch;
    @apply max-lg:gap-1 max-lg:px-gutter max-lg:py-3 max-lg:border-t max-lg:border-brand-gray;
    @apply max-lg:bg-white max-lg:dark:bg-brand-anthracite-dark max-lg:dark:border-brand-anthracite;
    @apply max-lg:shadow-lg;
  }
}
</style>
