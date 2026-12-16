<script lang="ts">
/**
 * The button that opens and closes its item's AccordionContent. It
 * renders inside a heading, as the WAI-ARIA accordion pattern asks;
 * set the level with `headingLevel` on AccordionRoot.
 */
export default {};
</script>

<script setup lang="ts">
import { computed } from "vue";
import { useAccordionContext, useAccordionItemContext } from "./context";

defineOptions({ name: "MinimlAccordionTrigger" });

defineSlots<{
  /** The item's title. */
  default(): unknown;
}>();

const accordion = useAccordionContext("AccordionTrigger");
const item = useAccordionItemContext("AccordionTrigger");

const heading = computed(() => `h${accordion.headingLevel.value}`);
</script>

<template>
  <!-- The button is the only element inside the heading, as the
       WAI-ARIA accordion pattern asks -->
  <component :is="heading" class="mm-accordion__heading">
    <button
      :id="item.triggerId"
      type="button"
      class="mm-accordion__trigger"
      :aria-expanded="item.open.value ? 'true' : 'false'"
      :aria-controls="item.contentId"
      :disabled="item.disabled.value || undefined"
      @click="item.toggle()"
    >
      <span class="mm-accordion__label"><slot /></span>
      <span class="mm-accordion__icon" aria-hidden="true" />
    </button>
  </component>
</template>

<style>
/* The heading only carries the level; the button sets the text style */
:where(.mm-accordion__heading) {
  margin: 0;
  font: inherit;
}

:where(.mm-accordion__trigger) {
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--mm-space-3);
  width: 100%;
  margin: 0;
  padding: var(--mm-space-3) 0;
  border: 0;
  background: none;
  color: var(--mm-text);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-md);
  font-weight: var(--mm-font-weight-medium);
  line-height: var(--mm-line-height-tight);
  text-align: start;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

@media (hover: hover) {
  :where(.mm-accordion__trigger:hover:not(:disabled) .mm-accordion__label) {
    text-decoration: underline;
  }
}

:where(.mm-accordion__trigger:focus-visible) {
  outline: var(--mm-focus-ring-width) solid var(--mm-focus-ring);
  outline-offset: var(--mm-focus-ring-offset);
  border-radius: var(--mm-radius-sm);
}

:where(.mm-accordion__trigger:disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}

/*
 * A chevron drawn from two borders of a small square, turned to point
 * down. Open, it turns to point up. The translate keeps it centred on
 * the text line in both positions.
 */
:where(.mm-accordion__icon) {
  flex-shrink: 0;
  box-sizing: border-box;
  width: 0.5rem;
  height: 0.5rem;
  margin-inline-end: var(--mm-space-1);
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  color: var(--mm-text-muted);
  transform: translateY(-25%) rotate(45deg);
  transition: transform var(--mm-duration-base) var(--mm-ease-out);
}

:where(.mm-accordion__trigger[aria-expanded="true"] .mm-accordion__icon) {
  transform: translateY(25%) rotate(-135deg);
}

/* Reduced motion: the chevron turns without a transition */
@media (prefers-reduced-motion: reduce) {
  :where(.mm-accordion__icon) {
    transition: none;
  }
}
</style>
