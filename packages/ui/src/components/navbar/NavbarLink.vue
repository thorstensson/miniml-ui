<script lang="ts">
/**
 * A link in NavbarList. Following it closes the collapsed panel. Mark
 * the current page with `aria-current="page"`; RouterLink sets it
 * itself on the exact active route.
 */
export default {};
</script>

<script setup lang="ts">
import type { Component } from "vue";
import { useNavbarContext } from "./context";

export interface NavbarLinkProps {
  /**
   * Element or component to render, such as `"a"` or `RouterLink`.
   * Attributes such as `href`, `to` and `aria-current` pass through to
   * it, not to the list item around it.
   */
  as?: string | Component;
}

defineOptions({ name: "MinimlNavbarLink", inheritAttrs: false });

const { as = "a" } = defineProps<NavbarLinkProps>();

defineSlots<{
  /** The link text. */
  default(): unknown;
}>();

const navbar = useNavbarContext("NavbarLink");
</script>

<template>
  <!-- The click is caught on the li, so it works whatever `as` renders -->
  <li class="mm-navbar__item" @click="navbar.close()">
    <component :is="as" class="mm-navbar__link" v-bind="$attrs">
      <slot />
    </component>
  </li>
</template>

<style>
:where(.mm-navbar__item) {
  margin: 0;
}

:where(.mm-navbar__link) {
  display: block;
  padding: var(--mm-space-2) var(--mm-space-3);
  border-radius: var(--mm-radius-sm);
  color: var(--mm-text-muted);
  font-size: var(--mm-font-size-md);
  font-weight: var(--mm-font-weight-medium);
  line-height: var(--mm-line-height-tight);
  text-decoration: none;
  -webkit-tap-highlight-color: transparent;
  transition:
    color var(--mm-duration-fast) var(--mm-ease-out),
    background-color var(--mm-duration-fast) var(--mm-ease-out);
}

/* The current page: an accent underline that works in the row and in
   the stacked panel alike */
:where(.mm-navbar__link[aria-current="page"]) {
  color: var(--mm-text);
  text-decoration: underline;
  text-decoration-color: var(--mm-accent);
  text-decoration-thickness: 2px;
  text-underline-offset: 0.375em;
}

@media (hover: hover) {
  :where(.mm-navbar__link:hover) {
    color: var(--mm-text);
    background-color: var(--mm-surface);
  }
}

:where(.mm-navbar__link:focus-visible) {
  outline: var(--mm-focus-ring-width) solid var(--mm-focus-ring);
  outline-offset: var(--mm-focus-ring-offset);
}
</style>
