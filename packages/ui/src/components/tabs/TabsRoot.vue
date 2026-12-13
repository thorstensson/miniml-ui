<script lang="ts">
/**
 * Wraps the tabs' parts and shares the selected tab with them. It
 * renders nothing itself; every other Tabs part must sit inside it.
 */
export default {};
</script>

<script setup lang="ts">
import { computed, provide, useId } from "vue";
import { TabsKey } from "./context";

// The unions are written out, not aliased, so the docs' props table
// shows the allowed values instead of a type name
export interface TabsRootProps {
  /**
   * `horizontal` moves between tabs with Left and Right, `vertical`
   * with Up and Down. Vertical tabs stack; place the list and the
   * panels side by side in your own layout.
   */
  orientation?: "horizontal" | "vertical";
  /**
   * `automatic` selects a tab as soon as it gets focus. `manual` only
   * moves focus, and Enter or Space selects. Use `manual` when showing
   * a panel is slow, for example when it loads data.
   */
  activation?: "automatic" | "manual";
}

defineOptions({ name: "MinimlTabsRoot" });

const { orientation = "horizontal", activation = "automatic" } =
  defineProps<TabsRootProps>();

/**
 * The `value` of the selected tab. Bind it with `v-model`: your
 * component owns the state, and the tabs update it when the user
 * selects one.
 */
const model = defineModel<string>({ required: true });

defineSlots<{
  /** The tabs' parts: a TabsList with TabsTriggers, and the TabsContents. */
  default(): unknown;
}>();

const baseId = useId();

provide(TabsKey, {
  value: computed(() => model.value),
  orientation: computed(() => orientation),
  activation: computed(() => activation),
  triggerId: (value) => `${baseId}-trigger-${value}`,
  contentId: (value) => `${baseId}-content-${value}`,
  select: (value) => (model.value = value),
});
</script>

<template>
  <slot />
</template>
