<script lang="ts">
/**
 * A tab inside TabsList. Clicking it, or Enter or Space, selects it.
 * Only the selected tab is in the page's tab order; arrow keys reach
 * the rest.
 */
export default {};
</script>

<script setup lang="ts">
import { computed } from "vue";
import { useTabsContext } from "./context";

export interface TabsTriggerProps {
  /**
   * Identifies the tab and matches it to the TabsContent with the same
   * `value`. It becomes part of an id, so it must not contain spaces.
   */
  value: string;
  /** Stops the tab from being selected. Arrow keys skip it. */
  disabled?: boolean;
}

defineOptions({ name: "MinimlTabsTrigger" });

const { value, disabled = false } = defineProps<TabsTriggerProps>();

defineSlots<{
  /** The tab's label. */
  default(): unknown;
}>();

const tabs = useTabsContext("TabsTrigger");

const selected = computed(() => tabs.value.value === value);
</script>

<template>
  <!-- data-value lets TabsList select this tab when arrow keys focus it -->
  <button
    :id="tabs.triggerId(value)"
    type="button"
    role="tab"
    class="mm-tabs__trigger"
    :aria-selected="selected ? 'true' : 'false'"
    :aria-controls="tabs.contentId(value)"
    :tabindex="selected ? 0 : -1"
    :disabled="disabled || undefined"
    :data-value="value"
    @click="tabs.select(value)"
  >
    <slot />
  </button>
</template>

<style>
:where(.mm-tabs__trigger) {
  box-sizing: border-box;
  flex-shrink: 0;
  margin: 0;
  padding: var(--mm-space-2) var(--mm-space-3);
  border: 0;
  border-bottom: 2px solid transparent;
  background: none;
  color: var(--mm-text-muted);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-md);
  font-weight: var(--mm-font-weight-medium);
  line-height: var(--mm-line-height-tight);
  white-space: nowrap;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition:
    color var(--mm-duration-fast) var(--mm-ease-out),
    border-color var(--mm-duration-fast) var(--mm-ease-out);
}

/* Vertical: the underline becomes a bar on the inline end */
:where([aria-orientation="vertical"] > .mm-tabs__trigger) {
  border-bottom: 0;
  border-inline-end: 2px solid transparent;
  text-align: start;
}

:where(.mm-tabs__trigger[aria-selected="true"]) {
  color: var(--mm-text);
  border-color: var(--mm-accent);
}

@media (hover: hover) {
  :where(.mm-tabs__trigger:hover:not(:disabled)) {
    color: var(--mm-text);
  }
}

/*
 * Inset ring: the list scrolls, so a ring outside the tab would be
 * clipped. It sits 2px further in, inside the selected underline or bar,
 * so the ring doesn't cover it.
 */
:where(.mm-tabs__trigger:focus-visible) {
  outline: var(--mm-focus-ring-width) solid var(--mm-focus-ring);
  outline-offset: calc(-1 * var(--mm-focus-ring-width) - 2px);
  border-radius: var(--mm-radius-sm);
}

:where(.mm-tabs__trigger:disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
