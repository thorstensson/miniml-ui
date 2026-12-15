<script setup lang="ts">
import { ref } from "vue";
import {
  NavbarRoot,
  NavbarBrand,
  NavbarToggle,
  NavbarList,
  NavbarLink,
} from "miniml-ui";

const open = ref(false);
</script>

<template>
  <NavbarRoot v-model:open="open" aria-label="With open state">
    <NavbarBrand>
      <a href="/" class="brand">miniml-ui</a>
    </NavbarBrand>
    <NavbarToggle />
    <NavbarList>
      <NavbarLink href="/" aria-current="page">Home</NavbarLink>
      <NavbarLink href="/components">Components</NavbarLink>
      <NavbarLink href="/guides">Guides</NavbarLink>
      <NavbarLink href="/about">About</NavbarLink>
    </NavbarList>
  </NavbarRoot>
  <p class="content" :class="{ dimmed: open }">
    open: {{ open }}. This content dims while the panel is open.
  </p>
</template>

<style scoped>
.brand {
  color: inherit;
  font-weight: 600;
  text-decoration: none;
}

.content {
  margin: 0;
  padding: 1.5rem 1rem;
  color: var(--mm-text-muted);
  font-size: var(--mm-font-size-md);
  transition: opacity var(--mm-duration-base);
}

.dimmed {
  opacity: 0.4;
}
</style>
