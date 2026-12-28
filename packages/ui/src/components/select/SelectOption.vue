<script lang="ts">
/**
 * One option in a Select, a native `<option>`. Put text in it, with an
 * image or SVG beside it if you like. Browsers that can't style a
 * select's list show only the text, so always include it.
 */
export default {};
</script>

<script setup lang="ts">
import { onMounted, onUnmounted, onUpdated, useTemplateRef, watch } from "vue";
import { useSelectContext } from "./context";

export interface SelectOptionProps {
  /** The value Select's `v-model` gets, and the value a form submits. */
  value: string;
  /** Disables this option. */
  disabled?: boolean;
}

defineOptions({ name: "MinimlSelectOption" });

const { value, disabled = false } = defineProps<SelectOptionProps>();

defineSlots<{
  /** The option's text, with an image or SVG if you like. */
  default(): unknown;
}>();

const select = useSelectContext();
const el = useTemplateRef<HTMLOptionElement>("option-el");

// The `selected` attribute only marks the first choice, so HTML from a
// server shows it before Vue runs. After that, Select sets the value.
const initiallySelected = select.initialValue === value;

// Options can come and go, for example when a list loads later
onMounted(select.sync);
onUnmounted(select.sync);
watch(() => value, select.sync, { flush: "post" });

// The browser copies the chosen option into the closed box once, when it
// is chosen. New content in the option has to be copied again.
onUpdated(() => {
  if (el.value?.selected) {
    select.refreshChosen();
  }
});
</script>

<template>
  <option
    ref="option-el"
    class="mm-select__option"
    :value="value"
    :selected.attr="initiallySelected || undefined"
    :disabled="disabled || undefined"
  >
    <slot />
  </option>
</template>

<style>
/* Only browsers that can style the list; the others draw it themselves */
@supports (appearance: base-select) {
  :where(.mm-select__option) {
    padding: var(--mm-space-2);
    border-radius: var(--mm-radius-sm);
    cursor: pointer;
  }

  /* The tick, at the end of the row. The browser hides it on the others */
  :where(.mm-select__option)::checkmark {
    order: 1;
    margin-inline-start: auto;
  }

  @media (hover: hover) {
    :where(.mm-select__option:not(:disabled):hover) {
      background-color: var(--mm-surface-raised);
    }
  }

  :where(.mm-select__option:focus-visible) {
    outline: var(--mm-focus-ring-width) solid var(--mm-focus-ring);
    outline-offset: calc(-1 * var(--mm-focus-ring-width));
    background-color: var(--mm-surface-raised);
  }

  :where(.mm-select__option:disabled) {
    cursor: not-allowed;
  }
}
</style>
