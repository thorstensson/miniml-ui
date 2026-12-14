<script lang="ts">
/**
 * A navigation bar that collapses its links behind a menu button when
 * the window gets narrow. Renders a `<nav>`; name it with `aria-label` when the
 * page has more than one. Escape, a click outside, focus leaving the
 * bar or following a link closes the open panel.
 */
export default {};
</script>

<script setup lang="ts">
import { computed, provide, useId, useTemplateRef, watch } from "vue";
import { NavbarKey } from "./context";

// The union is written out, not aliased, so the docs' props table
// shows the allowed values instead of a type name
export interface NavbarRootProps {
  /**
   * The window width below which the links collapse behind the menu
   * button. `sm` 40rem (640px), `md` 48rem (768px), `lg` 64rem
   * (1024px), with pixels at the browser's default 16px font size.
   */
  breakpoint?: "sm" | "md" | "lg";
  /**
   * Aligns the links in the collapsed panel: `end` lines them up under
   * the menu button, `start` under the brand. The wide row is not
   * affected.
   */
  panelAlign?: "start" | "end";
}

defineOptions({ name: "MinimlNavbarRoot" });

const { breakpoint = "lg", panelAlign = "end" } =
  defineProps<NavbarRootProps>();

/**
 * Whether the collapsed panel is open. Optional: without `v-model:open`
 * the navbar keeps the state itself. Bind it to open or close the panel
 * from your own code.
 */
const open = defineModel<boolean>("open", { default: false });

defineSlots<{
  /** The navbar's parts: a NavbarBrand, a NavbarToggle and a NavbarList. */
  default(): unknown;
}>();

const toggleId = useId();
const listId = useId();
const el = useTemplateRef<HTMLElement>("nav-el");

const classes = computed(() => [
  "mm-navbar",
  `mm-navbar--${breakpoint}`,
  `mm-navbar--panel-${panelAlign}`,
]);

function close() {
  open.value = false;
}

provide(NavbarKey, {
  open: computed(() => open.value),
  toggleId,
  listId,
  toggle: () => (open.value = !open.value),
  close,
});

// Escape closes the panel and returns focus to the toggle, as in the
// WAI-ARIA disclosure navigation example
function onKeydown(event: KeyboardEvent) {
  if (event.key !== "Escape" || !open.value) return;
  close();
  document.getElementById(toggleId)?.focus();
}

// Focus moving to something outside the bar closes the panel. A null
// relatedTarget (the window lost focus, or a click on nothing
// focusable) is left to the outside-click listener below.
function onFocusout(event: FocusEvent) {
  const next = event.relatedTarget as Node | null;
  const nav = event.currentTarget as HTMLElement;
  if (open.value && next && !nav.contains(next)) close();
}

// A click outside closes the panel. The listener only exists while the
// panel is open. The document check keeps server rendering safe when
// v-model:open starts as true.
watch(
  open,
  (isOpen, _, onCleanup) => {
    if (!isOpen || typeof document === "undefined") return;

    function onPointerdown(event: PointerEvent) {
      if (!el.value?.contains(event.target as Node)) close();
    }

    document.addEventListener("pointerdown", onPointerdown);
    onCleanup(() => document.removeEventListener("pointerdown", onPointerdown));
  },
  { immediate: true },
);
</script>

<template>
  <!-- aria-label and other attributes fall through to the nav. The nav
       anchors the collapsed panel; the inner div lays out the bar. -->
  <nav
    ref="nav-el"
    :class="classes"
    @keydown="onKeydown"
    @focusout="onFocusout"
  >
    <div class="mm-navbar__bar">
      <slot />
    </div>
  </nav>
</template>

<style>
/* position: relative anchors the collapsed panel just below the bar */
:where(.mm-navbar) {
  position: relative;
  border-bottom: var(--mm-border-width) solid var(--mm-border);
  background-color: var(--mm-bg);
  color: var(--mm-text);
  font-family: var(--mm-font-sans);
}

/*
 * Every property the breakpoints change is set here and only here, not
 * in the parts' own files. All rules have zero specificity, so the later
 * one wins, and the parts' styles may load after this file.
 */

/* Wide layout: brand on the left, links on the right, no toggle.
   space-between also puts the toggle on the right once it shows. */
:where(.mm-navbar__bar) {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--mm-space-3);
  padding: var(--mm-space-2) var(--mm-space-4);
}

:where(.mm-navbar__toggle) {
  display: none;
}

:where(.mm-navbar__list) {
  display: flex;
  align-items: center;
  margin: 0;
  padding: 0;
}

/* panelAlign="end". In the wide row each link is only as wide as its
   text, so this only shows in the collapsed panel's full-width rows. */
:where(.mm-navbar--panel-end .mm-navbar__link) {
  text-align: end;
}

/*
 * Collapsed layout, one block per breakpoint, measured on the window.
 * Variables can't be used in a media query condition, so each preset
 * writes its width out. rem in a media query is the browser's default
 * font size, not the page's.
 *
 * The toggle shows, and the list becomes a panel that floats over the
 * page just below the bar's border, full width, hidden until opened.
 * Its inline padding plus the links' own padding equals the bar's
 * padding, so the link text lines up with the brand or the toggle.
 * Long lists scroll inside the panel instead of running off the screen;
 * 4rem roughly allows for a bar at the top of the page.
 *
 * Opening, the panel fades in and unrolls down from the bar: clip-path
 * moves its bottom edge from the top to past the bottom. The open clip
 * reaches 1.5rem beyond the sides and bottom, so the shadow isn't cut
 * off. Closing runs the same in reverse.
 *
 * display is transitioned with allow-discrete, so the panel stays
 * visible while it closes. The open rule must come before
 * @starting-style.
 */
@media (width < 40rem) {
  :where(.mm-navbar--sm .mm-navbar__toggle) {
    display: inline-flex;
  }
  :where(.mm-navbar--sm .mm-navbar__list) {
    position: absolute;
    top: calc(100% + var(--mm-border-width));
    inset-inline: 0;
    z-index: var(--mm-z-navbar);
    display: none;
    flex-direction: column;
    align-items: stretch;
    max-height: calc(100dvh - 4rem);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: var(--mm-space-2) calc(var(--mm-space-4) - var(--mm-space-3));
    border-bottom: var(--mm-border-width) solid var(--mm-border);
    background-color: var(--mm-bg);
    box-shadow: var(--mm-shadow-overlay);
    opacity: 0;
    transform: translateY(calc(-1 * var(--mm-motion-distance)));
    clip-path: inset(0 -1.5rem 100% -1.5rem);
  }
  :where(.mm-navbar--sm .mm-navbar__list--open) {
    display: flex;
    opacity: 1;
    transform: none;
    clip-path: inset(0 -1.5rem -1.5rem -1.5rem);
  }
  @starting-style {
    :where(.mm-navbar--sm .mm-navbar__list--open) {
      opacity: 0;
      transform: translateY(calc(-1 * var(--mm-motion-distance)));
      clip-path: inset(0 -1.5rem 100% -1.5rem);
    }
  }
}

@media (width < 48rem) {
  :where(.mm-navbar--md .mm-navbar__toggle) {
    display: inline-flex;
  }
  :where(.mm-navbar--md .mm-navbar__list) {
    position: absolute;
    top: calc(100% + var(--mm-border-width));
    inset-inline: 0;
    z-index: var(--mm-z-navbar);
    display: none;
    flex-direction: column;
    align-items: stretch;
    max-height: calc(100dvh - 4rem);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: var(--mm-space-2) calc(var(--mm-space-4) - var(--mm-space-3));
    border-bottom: var(--mm-border-width) solid var(--mm-border);
    background-color: var(--mm-bg);
    box-shadow: var(--mm-shadow-overlay);
    opacity: 0;
    transform: translateY(calc(-1 * var(--mm-motion-distance)));
    clip-path: inset(0 -1.5rem 100% -1.5rem);
  }
  :where(.mm-navbar--md .mm-navbar__list--open) {
    display: flex;
    opacity: 1;
    transform: none;
    clip-path: inset(0 -1.5rem -1.5rem -1.5rem);
  }
  @starting-style {
    :where(.mm-navbar--md .mm-navbar__list--open) {
      opacity: 0;
      transform: translateY(calc(-1 * var(--mm-motion-distance)));
      clip-path: inset(0 -1.5rem 100% -1.5rem);
    }
  }
}

@media (width < 64rem) {
  :where(.mm-navbar--lg .mm-navbar__toggle) {
    display: inline-flex;
  }
  :where(.mm-navbar--lg .mm-navbar__list) {
    position: absolute;
    top: calc(100% + var(--mm-border-width));
    inset-inline: 0;
    z-index: var(--mm-z-navbar);
    display: none;
    flex-direction: column;
    align-items: stretch;
    max-height: calc(100dvh - 4rem);
    overflow-y: auto;
    overscroll-behavior: contain;
    padding: var(--mm-space-2) calc(var(--mm-space-4) - var(--mm-space-3));
    border-bottom: var(--mm-border-width) solid var(--mm-border);
    background-color: var(--mm-bg);
    box-shadow: var(--mm-shadow-overlay);
    opacity: 0;
    transform: translateY(calc(-1 * var(--mm-motion-distance)));
    clip-path: inset(0 -1.5rem 100% -1.5rem);
  }
  :where(.mm-navbar--lg .mm-navbar__list--open) {
    display: flex;
    opacity: 1;
    transform: none;
    clip-path: inset(0 -1.5rem -1.5rem -1.5rem);
  }
  @starting-style {
    :where(.mm-navbar--lg .mm-navbar__list--open) {
      opacity: 0;
      transform: translateY(calc(-1 * var(--mm-motion-distance)));
      clip-path: inset(0 -1.5rem 100% -1.5rem);
    }
  }
}
</style>
