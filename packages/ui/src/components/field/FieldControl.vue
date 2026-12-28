<script lang="ts">
/**
 * The field's native `<input>`, or `<textarea>` with `as`. Attributes
 * such as `type`, `name`, `required` and `disabled` go to it. On submit,
 * the browser's checks run as usual; FieldError shows the message in
 * place of the browser's bubble, and the first invalid field gets focus.
 */
export default {};
</script>

<script setup lang="ts">
import { useTemplateRef, watch } from "vue";
import { useFieldContext } from "./context";
import { useFieldControl } from "./useFieldControl";

export interface FieldControlProps {
  /** Element to render: a one-line `input` or a multi-line `textarea`. */
  as?: "input" | "textarea";
}

defineOptions({ name: "MinimlFieldControl" });

const { as = "input" } = defineProps<FieldControlProps>();

/**
 * The control's value. Optional: without `v-model` the control keeps
 * the value itself.
 */
const model = defineModel<string>({ default: "" });

const field = useFieldContext("FieldControl");
const el = useTemplateRef<HTMLInputElement | HTMLTextAreaElement>("control-el");

const { describedBy, ariaInvalid, recheck, onInvalid } = useFieldControl(
  field,
  el,
);

function onInput(event: Event) {
  model.value = (event.target as HTMLInputElement | HTMLTextAreaElement).value;
  recheck();
}

// A value set from code is checked again too, once the DOM has it
watch(model, recheck, { flush: "post" });
</script>

<template>
  <component
    :is="as"
    :id="field.controlId"
    ref="control-el"
    class="mm-field__control"
    :value="model"
    :aria-describedby="describedBy"
    :aria-invalid="ariaInvalid"
    @input="onInput"
    @invalid="onInvalid"
  />
</template>

<style>
/*
 * 1rem text: iOS Safari zooms into a focused input whose text is 15px
 * or smaller (CSS-Tricks, 2021). The block padding takes off the border,
 * so a one-line input is 2.25rem tall, the same as a medium Button.
 */
:where(.mm-field__control) {
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-height: 2.25rem;
  margin: 0;
  padding: calc(var(--mm-space-2) - var(--mm-border-width)) var(--mm-space-3);
  border: var(--mm-border-width) solid var(--mm-text-muted);
  border-radius: var(--mm-radius-md);
  background-color: var(--mm-bg);
  color: var(--mm-text);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-lg);
  line-height: var(--mm-line-height-tight);
  transition: border-color var(--mm-duration-fast) var(--mm-ease-out);
}

:where(textarea.mm-field__control) {
  resize: vertical;
}

@media (hover: hover) {
  :where(.mm-field__control:not(:disabled):hover) {
    border-color: var(--mm-text);
  }
}

:where(.mm-field__control:focus-visible) {
  outline: var(--mm-focus-ring-width) solid var(--mm-focus-ring);
  outline-offset: var(--mm-focus-ring-offset);
}

/* nord11 reaches 3.06:1 on nord0 and 3.55:1 on nord6, enough for a border */
:where(.mm-field__control[aria-invalid="true"]) {
  border-color: var(--mm-danger);
}

:where(.mm-field__control:disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
