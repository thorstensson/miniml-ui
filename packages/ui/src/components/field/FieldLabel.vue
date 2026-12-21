<script lang="ts">
/**
 * The field's visible label. A click on it focuses the control.
 */
export default {};
</script>

<script setup lang="ts">
import { useFieldContext } from "./context";

defineOptions({ name: "MinimlFieldLabel" });

defineSlots<{
  /** The label text. */
  default(): unknown;
}>();

const field = useFieldContext("FieldLabel");
</script>

<template>
  <label :for="field.controlId" class="mm-field__label">
    <slot />
  </label>
</template>

<style>
:where(.mm-field__label) {
  color: var(--mm-text);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-md);
  font-weight: var(--mm-font-weight-medium);
  line-height: var(--mm-line-height-tight);
}
</style>
