<script lang="ts" setup>
/**
 * Banner at the end of every page that invites visitors to become a member of the association and
 * links to the membership application. The segmented ring of the logo of the association shines
 * faintly through the band at its edge.
 */
import BlueBar from '~/components/layout/BlueBar.vue'
import Content from '~/components/layout/Content.vue'
import MembershipApplicationLink from './MembershipApplicationLink.vue'
</script>

<template>
  <aside>
    <BlueBar>
      <Content class="membership-banner">
        <p>Werde Teil der Bewegung!</p>
        <p>
          <strong
            >Jeder Beitrag st&auml;rkt unsere Arbeit f&uuml;r digitale Inklusion in
            Deutschland.</strong
          >
        </p>
        <MembershipApplicationLink />
      </Content>
    </BlueBar>
  </aside>
</template>

<style scoped>
@reference "../../../assets/css/main.css";

aside {
  @apply relative isolate;
}

aside::before {
  @apply absolute inset-0 pointer-events-none bg-no-repeat;
  @apply print:hidden;
  background-image: url('@/assets/images/logo-ring.svg');
  background-position: right -9rem top -3rem;
  background-size: 20rem;
  content: '';

  @variant sm {
    background-position: right -7rem center;
    background-size: 34rem;
  }
}

.membership-banner {
  @apply relative z-1 py-section flex flex-col items-center gap-5;
  @apply print:hidden;
}

p {
  @apply m-0 text-lg font-bold leading-relaxed text-center;
}

strong {
  @apply text-3xl sm:text-5xl leading-relaxed;
}
</style>
