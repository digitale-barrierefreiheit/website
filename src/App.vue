<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header>
    <div class="logo">Digitale Barrierefreiheit e.V.</div>
    <nav>
      <ul>
        <li>
          <RouterLink to="/">Der Verein</RouterLink>
        </li>
        <li>
          <RouterLink to="/kb">Wissenswertes</RouterLink>
        </li>
        <li>
          <a href="https://forms.microsoft.com/Pages/ResponsePage.aspx?id=hMsVrIyAaUO-QDXR3394JG6n0dqFdjxBt6VUfx2tpABUNElPNTgwUzk0MEZZNThIRFdVUVA0SlBZTC4u">
            Mitglied werden
          </a>
        </li>
        <li>
          <a href="https://digitalebarrierefreiheit.sharepoint.com/">Login</a>
        </li>
      </ul>
    </nav>
  </header>

  <div class="main-container">
    <main>
      <RouterView />
    </main>
  </div>

  <footer>
    <div>
      <div>
        <address>
          <p>
            <strong> Digitale Barrierefreiheit e.V. </strong><br />
            Postfach 4104<br />
            D-90021 N&uuml;rnberg
          </p>
          <p>
            E-Mail: <a href="mailto:verein@digitale-barrierefreiheit.org">
              verein@digitale-barrierefreiheit.org
            </a>
          </p>
        </address>
      </div>
      <div id="registerinfo">
        <p>
          eingetragen im <strong>Vereinsregister</strong> des<br />
          Amtsgericht Nürnberg
        </p>
        <p class="mt-2">
          <strong>Registernummer:</strong> VR XXXX*<br />
        </p>
        <p class="mt-2 text-xs">
          *Notartermin erfolgte am 3.2.2025 erfolgt;<br />Nummer in Kürze verfügbar
        </p>
      </div>
      <div>
        <p><strong>Sitz:</strong> N&uuml;rnberg</p>
        <p class="mt-2">
          <strong>Vertretungsberechtigte Vorst&auml;nde:</strong>
          <ul>
            <li>Herr Thomas Worm</li>
            <li>Herr Markus Wilfinger</li>
          </ul>
        </p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
header {
  @apply sticky left-0 top-0 right-0 w-full bg-gray-700 flex text-white;
}

header .logo {
  @apply flex-1;
}

header nav {
  @apply flex-1;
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

div.main-container {
  @apply bg-white w-full m-0 pt-7 pb-11;
}

main {
  @apply mx-auto max-w-screen-md;
}

footer {
  @apply bg-gray-900 text-white text-xs mx-auto max-w-screen-md;
}

footer > div {
  @apply container mx-auto flex;
}

footer > div > * {
  @apply m-3;
}
</style>
