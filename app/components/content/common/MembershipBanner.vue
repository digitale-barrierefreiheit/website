<script lang="ts" setup>
/**
 * Banner at the end of every page that invites visitors to become a member of the association and
 * links to the membership application.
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

.membership-banner {
  @apply py-section flex flex-col items-center gap-5;
  @apply print:hidden;
}

p {
  @apply m-0 text-lg font-bold leading-relaxed text-center;
}

strong {
  @apply text-3xl sm:text-5xl leading-relaxed;
}
</style>
