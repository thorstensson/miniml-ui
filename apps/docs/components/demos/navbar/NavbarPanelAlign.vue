<script setup lang="ts">
import {
  NavbarRoot,
  NavbarBrand,
  NavbarToggle,
  NavbarList,
  NavbarLink,
} from "miniml-ui";
</script>

<template>
  <NavbarRoot panel-align="start" aria-label="Panel aligned to start">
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
  <p class="content">Page content below the navbar.</p>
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
}
</style>
