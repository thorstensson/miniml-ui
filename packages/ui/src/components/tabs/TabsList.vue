<script lang="ts">
/**
 * The row of tabs. Arrow keys move between them, Home and End jump to
 * the first and last, and Tab leaves the list for the selected panel.
 * Name the set with `aria-label`, or `aria-labelledby` when a visible
 * heading already does.
 */
export default {};
</script>

<script setup lang="ts">
import { useRovingFocus } from "../../composables/useRovingFocus";
import { useTabsContext } from "./context";

defineOptions({ name: "MinimlTabsList" });

defineSlots<{
  /** The TabsTriggers. */
  default(): unknown;
}>();

const tabs = useTabsContext("TabsList");

// Disabled tabs are left out, so arrow keys skip them
const { onKeydown } = useRovingFocus({
  itemSelector: '[role="tab"]:not(:disabled)',
  orientation: tabs.orientation,
  onFocusItem(item) {
    const value = item.dataset.value;
    if (tabs.activation.value === "automatic" && value !== undefined) {
      tabs.select(value);
    }
  },
});
</script>

<template>
  <!-- aria-label and other attributes fall through to this div -->
  <div
    role="tablist"
    class="mm-tabs__list"
    :aria-orientation="
      tabs.orientation.value === 'vertical' ? 'vertical' : undefined
    "
    @keydown="onKeydown"
  >
    <slot />
  </div>
</template>

<style>
/*
 * The divider is an inset shadow rather than a border, so the selected
 * tab's underline can cover it. A border would sit outside the scroll
 * area and get clipped by overflow.
 */
:where(.mm-tabs__list) {
  display: flex;
  gap: var(--mm-space-1);
  box-shadow: inset 0 calc(-1 * var(--mm-border-width)) 0 var(--mm-border);
  /* Narrow widths: the tabs scroll sideways instead of wrapping */
  overflow-x: auto;
  scrollbar-width: thin;
}

:where(.mm-tabs__list[aria-orientation="vertical"]) {
  flex-direction: column;
  box-shadow: inset calc(-1 * var(--mm-border-width)) 0 0 var(--mm-border);
  overflow-x: visible;
}
</style>
