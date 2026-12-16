<script lang="ts">
/**
 * The panel that its item's AccordionTrigger opens and closes. Closed
 * panels stay mounted but `hidden`, so the trigger's `aria-controls`
 * always points at a panel that exists, and form fields inside keep
 * their values.
 */
export default {};
</script>

<script setup lang="ts">
import { useAccordionItemContext } from "./context";

defineOptions({ name: "MinimlAccordionContent" });

defineSlots<{
  /** The panel's content. */
  default(): unknown;
}>();

const item = useAccordionItemContext("AccordionContent");
</script>

<template>
  <!-- role="region" named by the trigger, as in the WAI-ARIA accordion
       example -->
  <div
    :id="item.contentId"
    role="region"
    class="mm-accordion__content"
    :aria-labelledby="item.triggerId"
    :hidden="!item.open.value"
  >
    <slot />
  </div>
</template>

<style>
/*
 * No display here: it would override the hidden attribute.
 *
 * Opening, the panel fades in and slides down a little. Closing is
 * instant, and the height changes at once both ways. With reduced
 * motion, --mm-motion-distance is 0, so only the fade is left.
 */
:where(.mm-accordion__content) {
  padding-bottom: var(--mm-space-4);
  color: var(--mm-text);
  font-family: var(--mm-font-sans);
  transition:
    opacity var(--mm-duration-base) var(--mm-ease-out),
    transform var(--mm-duration-base) var(--mm-ease-out);
}

@starting-style {
  :where(.mm-accordion__content) {
    opacity: 0;
    transform: translateY(calc(-1 * var(--mm-motion-distance)));
  }
}
</style>
