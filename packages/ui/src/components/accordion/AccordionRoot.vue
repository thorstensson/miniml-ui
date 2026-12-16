<script lang="ts">
/**
 * Wraps the accordion's items and shares which ones are open. It
 * renders nothing itself; every AccordionItem must sit inside it.
 */
export default {};
</script>

<script setup lang="ts">
import { computed, provide } from "vue";
import { AccordionKey } from "./context";

// The union is written out, not aliased, so the docs' props table
// shows the allowed values instead of a type name
export interface AccordionRootProps {
  /**
   * Lets several items be open at once. Without it, opening an item
   * closes the one that was open.
   */
  multiple?: boolean;
  /**
   * The level of the heading around each AccordionTrigger. Pick the
   * level that fits the page's outline.
   */
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6;
}

defineOptions({ name: "MinimlAccordionRoot" });

const { multiple = false, headingLevel = 3 } =
  defineProps<AccordionRootProps>();

/**
 * The `value`s of the open items. Optional: without `v-model` the
 * accordion keeps the state itself. Bind it to read the state, or to
 * open and close items from your own code. Without `multiple` it holds
 * at most one value.
 */
const model = defineModel<string[]>({ default: () => [] });

defineSlots<{
  /** The accordion's AccordionItems. */
  default(): unknown;
}>();

// Always assigns a new array: changing the old one in place would not
// update v-model
function toggle(value: string) {
  if (model.value.includes(value)) {
    model.value = model.value.filter((open) => open !== value);
  } else {
    model.value = multiple ? [...model.value, value] : [value];
  }
}

provide(AccordionKey, {
  value: computed(() => model.value),
  headingLevel: computed(() => headingLevel),
  toggle,
});
</script>

<template>
  <slot />
</template>
