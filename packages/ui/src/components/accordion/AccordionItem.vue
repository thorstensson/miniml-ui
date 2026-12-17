<script lang="ts">
/**
 * One item of the accordion: an AccordionTrigger and the
 * AccordionContent it opens and closes.
 */
export default {};
</script>

<script setup lang="ts">
import { computed, provide, useId } from "vue";
import { AccordionItemKey, useAccordionContext } from "./context";

export interface AccordionItemProps {
  /**
   * Identifies the item. AccordionRoot's `v-model` holds the values of
   * the open items.
   */
  value: string;
  /**
   * Stops the item from being opened or closed from its own heading.
   * Its open state still follows AccordionRoot's `v-model`.
   */
  disabled?: boolean;
}

defineOptions({ name: "MinimlAccordionItem" });

const { value, disabled = false } = defineProps<AccordionItemProps>();

defineSlots<{
  /** The item's parts: an AccordionTrigger and an AccordionContent. */
  default(): unknown;
}>();

const accordion = useAccordionContext("AccordionItem");

// The ids come from useId, not from value, so value may hold any text
const id = useId();

provide(AccordionItemKey, {
  open: computed(() => accordion.value.value.includes(value)),
  disabled: computed(() => disabled),
  triggerId: `${id}-trigger`,
  contentId: `${id}-content`,
  toggle: () => accordion.toggle(value),
});
</script>

<template>
  <div class="mm-accordion__item">
    <slot />
  </div>
</template>

<style>
:where(.mm-accordion__item) {
  border-bottom: var(--mm-border-width) solid var(--mm-border);
}
</style>
