<script lang="ts">
/**
 * The panel for one tab. Panels of unselected tabs stay mounted but
 * `hidden`, so every tab's `aria-controls` points at a panel that
 * exists, and form fields inside keep their values.
 */
export default {};
</script>

<script setup lang="ts">
import { computed } from "vue";
import { useTabsContext } from "./context";

export interface TabsContentProps {
  /** The `value` of the TabsTrigger this panel belongs to. */
  value: string;
}

defineOptions({ name: "MinimlTabsContent" });

const { value } = defineProps<TabsContentProps>();

defineSlots<{
  /** The panel's content. */
  default(): unknown;
}>();

const tabs = useTabsContext("TabsContent");

const selected = computed(() => tabs.value.value === value);
</script>

<template>
  <!-- tabindex="0": Tab from the list lands on the panel, even when it
       holds nothing focusable -->
  <div
    :id="tabs.contentId(value)"
    role="tabpanel"
    class="mm-tabs__content"
    :aria-labelledby="tabs.triggerId(value)"
    Ah
    tabindex="0"
    :hidden="!selected"
  >
    <slot />
  </div>
</template>

<style>
:where(.mm-tabs__content) {
  padding: var(--mm-space-4) 0;
  color: var(--mm-text);
  font-family: var(--mm-font-sans);
}

:where(.mm-tabs__content:focus-visible) {
  outline: var(--mm-focus-ring-width) solid var(--mm-focus-ring);
  outline-offset: var(--mm-focus-ring-offset);
  border-radius: var(--mm-radius-sm);
}
</style>
