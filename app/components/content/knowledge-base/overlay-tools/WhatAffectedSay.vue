<script lang="ts" setup>
import Content from '@/components/layout/Content.vue'
</script>

<template>
  <Content>
    <header>
      <h2>Was Betroffene &uuml;ber Overlay-Tools sagen</h2>
      <strong
        >Nutzer<span class="gender-colon"></span>innen und Fachverb&auml;nde weltweit warnen:
        Overlays versch&auml;rfen Barrieren, unterbrechen assistive Technologien und l&ouml;sen
        keine grundlegenden Probleme.</strong
      >
    </header>
    <div class="quotes">
      <figure>
        <blockquote>
          Overlays sind nicht barrierefrei. Sie beeintr&auml;chtigen unsere Technologie, setzen
          unsere Pr&auml;ferenzen au&szlig;er Kraft und geben vor, Probleme zu beheben, die
          eigentlich Entwicklungsarbeit erfordern.
        </blockquote>
        <figcaption>
          <a href="https://www.edf-feph.org/publications/joint-statement-on-accessibility-overlays/"
            >Stellungnahme</a
          >
          internationaler Behindertenverb&auml;nde
        </figcaption>
      </figure>
      <figure>
        <blockquote>
          Nachdem das Overlay geladen ist, kann ich nicht mehr &uuml;ber die Tastatur zum Men&uuml;
          navigieren. Es ist, als w&uuml;rde die Seite meine Befehle ignorieren.
        </blockquote>
        <figcaption>Screenreader-Nutzer auf WebAIM</figcaption>
      </figure>
      <figure>
        <blockquote>
          Overlay-Produkte machen Ihre Site nicht konform. Sie vermitteln ein falsches
          Sicherheitsgef&uuml;hl und richten mehr Schaden als Nutzen an.
        </blockquote>
        <figcaption>
          Initiative &quot;<a href="https://overlayfactsheet.com/">Overlay Fact Sheet</a>&quot;
          (600+ Fachleute weltweit)
        </figcaption>
      </figure>
    </div>
  </Content>
</template>

<style scoped>
@reference '../../../../assets/css/main.css';

header {
  @apply text-center pt-15 pb-10;
}

header h2 {
  @apply text-3xl sm:text-6xl leading-normal font-bold mb-5;
}

.quotes {
  @apply grid grid-cols-1 lg:grid-cols-3 gap-5;
  @apply print:block;
}

.quotes figure {
  @apply flex flex-col gap-5 w-full p-7 border-1 border-sky-700;
  @apply print:block print:gap-0 print:p-0;
}

.quotes figure > blockquote {
  @apply before:block before:content-[''] before:bg-cover before:size-7 before:mb-5 border-0;
  @apply text-lg leading-relaxed;
}

.quotes figure > blockquote::before {
  background-image: url('@/assets/images/kb/overlay-tools/quote.svg');
}
</style>
