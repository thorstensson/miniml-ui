<script lang="ts">
/**
 * The list of links. A row while the window is wider than the
 * breakpoint; below it, a panel that NavbarToggle opens and closes.
 */
export default {};
</script>

<script setup lang="ts">
import { useNavbarContext } from "./context";

defineOptions({ name: "MinimlNavbarList" });

defineSlots<{
  /** The NavbarLinks. */
  default(): unknown;
}>();

const navbar = useNavbarContext("NavbarList");
</script>

<template>
  <!-- No hidden attribute: CSS hides the list only while collapsed and
       closed, so the row still shows at wide widths -->
  <ul
    :id="navbar.listId"
    class="mm-navbar__list"
    :class="{ 'mm-navbar__list--open': navbar.open.value }"
  >
    <slot />
  </ul>
</template>

<style>
/*
 * Layout (display, direction, margin, padding) is set in NavbarRoot.vue,
 * next to the media queries that change it. The transition only
 * matters in the collapsed panel, where the list fades in and unrolls
 * down from the bar. Without allow-discrete support the second
 * declaration is dropped, so the first keeps the fade and unroll.
 */
:where(.mm-navbar__list) {
  gap: var(--mm-space-1);
  list-style: none;
  transition:
    opacity var(--mm-duration-base) var(--mm-ease-out),
    transform var(--mm-duration-base) var(--mm-ease-out),
    clip-path var(--mm-duration-base) var(--mm-ease-out);
  transition:
    opacity var(--mm-duration-base) var(--mm-ease-out),
    transform var(--mm-duration-base) var(--mm-ease-out),
    clip-path var(--mm-duration-base) var(--mm-ease-out),
    display var(--mm-duration-base) var(--mm-ease-out) allow-discrete;
}

/* Reduced motion: the panel opens and closes without a transition */
@media (prefers-reduced-motion: reduce) {
  :where(.mm-navbar__list) {
    transition: none;
  }
}
</style>
