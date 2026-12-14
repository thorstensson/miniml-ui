<script lang="ts">
/**
 * The menu button that opens and closes the collapsed panel. It only
 * shows while the window is narrower than the breakpoint.
 */
export default {};
</script>

<script setup lang="ts">
import { useNavbarContext } from "./context";

export interface NavbarToggleProps {
  /**
   * The button's name for screen readers. It stays the same when the
   * panel opens: `aria-expanded` already says whether it is open.
   */
  label?: string;
}

defineOptions({ name: "MinimlNavbarToggle" });

const { label = "Menu" } = defineProps<NavbarToggleProps>();

const navbar = useNavbarContext("NavbarToggle");
</script>

<template>
  <button
    :id="navbar.toggleId"
    type="button"
    class="mm-navbar__toggle"
    :aria-expanded="navbar.open.value ? 'true' : 'false'"
    :aria-controls="navbar.listId"
    @click="navbar.toggle()"
  >
    <!-- Three uneven bars, drawn and animated in CSS -->
    <span class="mm-navbar__icon" aria-hidden="true">
      <span class="mm-navbar__icon-line" />
      <span class="mm-navbar__icon-line" />
      <span class="mm-navbar__icon-line" />
    </span>
    <span class="mm-visually-hidden">{{ label }}</span>
  </button>
</template>

<style>
/* display is set in NavbarRoot.vue: hidden at wide widths, shown by
   its media queries */
:where(.mm-navbar__toggle) {
  flex-shrink: 0;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 2.5rem;
  height: 2.5rem;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: var(--mm-radius-md);
  background-color: var(--mm-surface);
  color: var(--mm-text);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color var(--mm-duration-fast) var(--mm-ease-out);
}

@media (hover: hover) {
  :where(.mm-navbar__toggle:hover) {
    background-color: var(--mm-surface-raised);
  }
}

:where(.mm-navbar__toggle:focus-visible) {
  outline: var(--mm-focus-ring-width) solid var(--mm-focus-ring);
  outline-offset: var(--mm-focus-ring-offset);
}

/*
 * Three uneven bars, aligned to the right: full, short, medium. All
 * sit on the centre line and are moved up and down with transform.
 */
:where(.mm-navbar__icon) {
  position: relative;
  width: 1.125rem;
  height: 0.875rem;
}

:where(.mm-navbar__icon-line) {
  position: absolute;
  top: calc(50% - 1px);
  right: 0;
  height: 2px;
  border-radius: 1px;
  background-color: currentColor;
  transition:
    transform var(--mm-duration-base) var(--mm-ease-out),
    width var(--mm-duration-base) var(--mm-ease-out),
    opacity var(--mm-duration-base) var(--mm-ease-out);
}

:where(.mm-navbar__icon-line:nth-child(1)) {
  width: 100%;
  transform: translateY(-0.375rem);
}

:where(.mm-navbar__icon-line:nth-child(2)) {
  width: 55%;
}

:where(.mm-navbar__icon-line:nth-child(3)) {
  width: 75%;
  transform: translateY(0.375rem);
}

/* Open: the short bars grow to full width as they cross into an X */
:where(
  .mm-navbar__toggle[aria-expanded="true"] .mm-navbar__icon-line:nth-child(1)
) {
  transform: rotate(45deg);
}

:where(
  .mm-navbar__toggle[aria-expanded="true"] .mm-navbar__icon-line:nth-child(2)
) {
  opacity: 0;
}

:where(
  .mm-navbar__toggle[aria-expanded="true"] .mm-navbar__icon-line:nth-child(3)
) {
  width: 100%;
  transform: rotate(-45deg);
}

/* Reduced motion: the icon swaps straight to the X and back */
@media (prefers-reduced-motion: reduce) {
  :where(.mm-navbar__icon-line) {
    transition: none;
  }
}
</style>
