<script lang="ts">
/**
 * The place for the logo, on the left of the bar. Usually holds a link
 * to the home page.
 */
export default {};
</script>

<script setup lang="ts">
import { useNavbarContext } from "./context";

defineOptions({ name: "MinimlNavbarBrand" });

defineSlots<{
  /** The logo, or a link wrapping it. */
  default(): unknown;
}>();

// Only checks that the brand sits inside NavbarRoot
useNavbarContext("NavbarBrand");
</script>

<template>
  <div class="mm-navbar__brand">
    <slot />
  </div>
</template>

<style>
:where(.mm-navbar__brand) {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  min-height: 2.5rem;
  font-size: var(--mm-font-size-lg);
  font-weight: var(--mm-font-weight-medium);
}
</style>
