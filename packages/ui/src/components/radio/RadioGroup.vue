<script lang="ts">
/**
 * A group of Radios to choose one from, rendered as a `<fieldset>` with
 * its `legend`. It holds the value of the chosen radio, and gives every
 * radio the same `name`.
 */
export default {};
</script>

<script setup lang="ts">
import { computed, provide, useId } from "vue";
import { RadioGroupKey } from "./context";

export interface RadioGroupProps {
  /** The group's visible label, rendered as the fieldset's `<legend>`. */
  legend?: string;
  /**
   * Form field name for the group. A form submits the chosen radio's
   * `value` under it. Without it, the group uses a generated name.
   */
  name?: string;
  /**
   * Makes a choice required: the browser stops the form from submitting
   * while no radio is chosen.
   */
  required?: boolean;
  /**
   * Disables every radio in the group, through the fieldset's native
   * `disabled`.
   */
  disabled?: boolean;
}

defineOptions({ name: "MinimlRadioGroup" });

const {
  legend,
  name,
  required = false,
  disabled = false,
} = defineProps<RadioGroupProps>();

/**
 * The value of the chosen radio. Optional: without `v-model` the group
 * keeps the choice itself. No radio is chosen while it is undefined.
 */
const model = defineModel<string>();

defineSlots<{
  /** The group's Radios. */
  default(): unknown;
}>();

// Radios without a shared name are not a group: the arrow keys would not
// move between them, and choosing one would not clear the others
const generatedName = useId();

provide(RadioGroupKey, {
  value: computed(() => model.value),
  name: computed(() => name || generatedName),
  required: computed(() => required),
  disabled: computed(() => disabled),
  select: (value) => (model.value = value),
});
</script>

<template>
  <fieldset
    class="mm-radio-group"
    role="radiogroup"
    :disabled="disabled || undefined"
  >
    <legend v-if="legend" class="mm-radio-group__legend">
      {{ legend }}
    </legend>
    <slot />
  </fieldset>
</template>

<style>
:where(.mm-radio-group) {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-2);
  min-inline-size: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

:where(.mm-radio-group__legend) {
  margin-bottom: var(--mm-space-2);
  padding: 0;
  color: var(--mm-text);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-md);
  font-weight: var(--mm-font-weight-medium);
  line-height: var(--mm-line-height-tight);
}
</style>
