<script lang="ts" setup>
/**
 * Section of the article about digital accessibility on why barriers affect so many people who see,
 * use their hands, understand or hear less well, with figures and their sources.
 */
import Content from '@/components/layout/Content.vue'
</script>

<template>
  <Content>
    <header>
      <h2>Warum Barrierefreiheit so viele betrifft</h2>
    </header>
    <div class="content-grid">
      <div class="topic-image">
        <img
          src="@/assets/images/kb/accessibility/brille.webp"
          alt="Brillenfassung mit runder Holzoptik auf gr&uuml;nlichem Untergrund &ndash; Symbol f&uuml;r visuelle Hilfsmittel."
        />
      </div>
      <div>
        <h3>Wenn Sehen zur Barriere wird</h3>
        <p>
          In Deutschland sind Millionen Menschen auf barrierefreie digitale Angebote angewiesen,
          allein aufgrund eingeschr&auml;nkter Sehf&auml;higkeit. So leben laut einer
          <a href="https://doi.org/10.1007/s00417-014-2591-9"
            >Studie im Deutschen &Auml;rzteblatt</a
          >
          rund sieben Millionen Menschen mit einer altersbedingten Makuladegeneration (<abbr
            title="Altersbedingte Makuladegeneration"
            >AMD</abbr
          >). Etwa jeder f&uuml;nfte Diabetiker entwickelt im Verlauf seiner Erkrankung eine
          <a href="https://www.aerzteblatt.de/archiv/201376">diabetische Retinopathie</a> &ndash;
          das betrifft rund zwei Millionen Menschen bundesweit. Auch der
          <a href="https://pubmed.ncbi.nlm.nih.gov/20164439/">Gr&uuml;ne Star</a> (Glaukom) ist mit
          einer Pr&auml;valenz von knapp 3&#x202F;% unter den 40- bis 80-J&auml;hrigen keine
          Seltenheit. <a href="https://gesund.bund.de/farbenblindheit">Farbenblindheit</a> wiederum
          betrifft etwa jeden zw&ouml;lften Mann &ndash; das entspricht mehr als drei Millionen
          Menschen in Deutschland. Und nicht zuletzt sind &uuml;ber 60&#x202F;% der Erwachsenen auf
          <a href="https://doi.org/10.1136/bjophthalmol-2013-304228">Brillen oder Kontaktlinsen</a>
          angewiesen, um am digitalen Alltag teilnehmen zu k&ouml;nnen.
        </p>
      </div>
      <div>
        <h3>H&uuml;rden f&uuml;r die H&auml;nde</h3>
        <p>
          Viele Menschen k&ouml;nnen digitale Ger&auml;te nur eingeschr&auml;nkt bedienen &ndash;
          etwa, weil sie die Maus nicht pr&auml;zise f&uuml;hren oder eine Tastatur nicht sicher
          nutzen k&ouml;nnen. Die Ursachen daf&uuml;r sind vielf&auml;ltig: Rund 15&#x202F;% der
          Bev&ouml;lkerung leiden unter einem
          <a href="https://hirnstiftung.org/krankheiten/karpaltunnelsyndrom/">Karpaltunnelsyndrom</a
          >, bei dem Nerven im Handgelenk eingeklemmt sind. Die
          <a
            href="https://edoc.rki.de/bitstream/handle/176904/12464/JHealthMonit_2025_01_Parkinson-1.pdf?isAllowed=y&sequence=1"
            >Parkinson-Krankheit</a
          >
          betrifft in Deutschland sch&auml;tzungsweise 300<span class="decimal-point"></span>000
          Menschen &ndash; sie geht oft mit Zittern, Muskelsteifigkeit und
          Koordinationsst&ouml;rungen einher. Etwa 800<span class="decimal-point"></span>000
          Menschen leben mit
          <a href="https://doi.org/10.1007/s10654-015-0094-6">Polyneuropathien</a>, also
          Nervensch&auml;digungen, die Bewegungen und Reaktionen erschweren. Und j&auml;hrlich
          erleiden rund 270<span class="decimal-point"></span>000 Menschen einen
          <a href="https://www.schlaganfall-hilfe.de/de/unsere-arbeit/zahlen-und-fakten"
            >Schlaganfall</a
          >, der oft zu bleibenden motorischen Einschr&auml;nkungen f&uuml;hrt.
        </p>
      </div>
      <div class="topic-image">
        <img
          src="@/assets/images/kb/accessibility/prothese-1-683x1024.webp"
          alt="Moderne Handprothese mit ausgestreckten Fingern, fotografiert vor grauem Hintergrund &ndash; als Symbol f&uuml;r motorische Unterst&uuml;tzung durch technische Hilfsmittel."
        />
      </div>
      <div class="topic-image">
        <img
          src="@/assets/images/kb/accessibility/brain-300x200.webp"
          alt="Symbolgrafik eines Kopfes, aus dem viele geschwungene Pfeile in unterschiedliche Richtungen verlaufen &ndash; dargestellt auf grauem Hintergrund, als Sinnbild f&uuml;r kognitive Prozesse oder Herausforderungen."
        />
      </div>
      <div>
        <h3>Kognitive Barrieren im Netz verstehen</h3>
        <p>
          Digitale Angebote stellen oft hohe Anforderungen an Aufmerksamkeit, Merkf&auml;higkeit und
          Reizverarbeitung &ndash; doch f&uuml;r viele Menschen sind diese Anforderungen eine
          H&uuml;rde. In Deutschland leben rund 1,8 Millionen Menschen mit
          <a href="https://www.aerzteblatt.de/int/archive/article/229227">Demenz oder Alzheimer</a>,
          deren kognitive F&auml;higkeiten nachlassen. Auch
          <abbr title="Aufmerksamkeitsdefizit- und Hyperaktivit&auml;tsst&ouml;rung">ADHS</abbr> im
          Erwachsenenalter ist weit verbreitet und betrifft etwa zwei Prozent der Erwachsenen
          &ndash; hier kann die Informationsverarbeitung, Reizfilterung oder Strukturwahrnehmung
          erschwert sein. Rund 800<span class="decimal-point"></span>000 Menschen leben mit
          <a href="https://doi.org/10.1007/s10309-022-00487-8">Epilepsie</a> &ndash; viele von ihnen
          reagieren sensibel auf visuelle Reize wie flackernde Inhalte, animierte Banner oder
          unerwartete Farbwechsel.
        </p>
      </div>
      <div>
        <h3>Barrieren im Ohr</h3>
        <p>
          In Deutschland leben rund 13 Millionen Menschen mit
          <a href="https://www.hno-aerzte-im-netz.de/krankheiten/schwerhoerigkeit/"
            >Schwerh&ouml;rigkeit</a
          >, das entspricht etwa 16&#x202F;% der Bev&ouml;lkerung. Davon sind rund 80<span
            class="decimal-point"
          ></span
          >000 Menschen <a href="https://doi.org/10.1515/9783839473146-011">geh&ouml;rlos</a> und
          vollst&auml;ndig auf visuelle oder schriftliche Kommunikation angewiesen. Besonders im
          Alter nimmt das Geh&ouml;r rapide ab: Mehr als die H&auml;lfte der &uuml;ber
          70-J&auml;hrigen ist von
          <a href="https://doi.org/10.1055/s-0042-106918">Altersschwerh&ouml;rigkeit</a> betroffen.
          Viele digitale Angebote setzen jedoch auf gesprochene Inhalte &ndash; ohne Untertitel,
          Transkripte oder visuelle Alternativen. Barrierefreiheit bedeutet hier: Informationen
          m&uuml;ssen auch ohne Ton vollst&auml;ndig erlebbar sein.
        </p>
      </div>
      <div class="topic-image">
        <img
          src="@/assets/images/kb/accessibility/audio.webp"
          alt="Wei&szlig;e In-Ear-Kopfh&ouml;rer liegen auf einem Notenblatt mit musikalischer Notation."
        />
      </div>
    </div>
  </Content>
</template>

<style scoped>
@reference '../../../../assets/css/main.css';

header {
  @apply my-15 border-b-2 border-brand-gradient;
  @apply print:border-0 print:m-0;
}

h2 {
  @apply py-10 w-full;
}

div.content-grid {
  @apply my-section grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10;
  @apply print:m-0 print:block;
}

div.content-grid .topic-image {
  @apply sm:col-span-2 lg:col-span-1 content-center justify-center align-middle;
  @apply print:hidden;
}

div.content-grid .topic-image img {
  @apply content-center justify-center align-middle mx-auto my-auto;
}

div.content-grid > div:not(.topic-image) {
  @apply sm:col-span-2 grid grid-cols-subgrid;
}

div.content-grid h3 {
  @apply after:content-['_'] after:block after:bg-brand-blue after:w-15 after:h-1 after:mt-7;
  @apply print:after:hidden;
}

div.content-grid p {
  @apply leading-relaxed;
  @apply print:leading-normal;
}
</style>
