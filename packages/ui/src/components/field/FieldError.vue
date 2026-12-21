<script lang="ts">
/**
 * The field's error message. It shows FieldRoot's `error`, or the
 * browser's own message once a submit has found the control invalid,
 * and renders nothing while there is none. Screen readers hear it with
 * the control, after a hidden "Error:".
 */
export default {};
</script>

<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import { useFieldContext } from "./context";

defineOptions({ name: "MinimlFieldError" });

const field = useFieldContext("FieldError");

onMounted(() => field.setHasError(true));
onUnmounted(() => field.setHasError(false));
</script>

<template>
  <p v-if="field.message.value" :id="field.errorId" class="mm-field__error">
    <!-- Vue keeps the line break as one space after the colon -->
    <span class="mm-visually-hidden">{{ field.errorPrefix.value }}:</span>
    {{ field.message.value }}
  </p>
</template>

<style>
/*
 * The text keeps the normal text colour: nord11 is too faint for text on
 * either background. The control's red border marks the error.
 *
 * The message fades in and slides down a little, as the Accordion's
 * panel opens. With reduced motion, --mm-motion-distance is 0, so only
 * the fade is left.
 */
:where(.mm-field__error) {
  margin: 0;
  color: var(--mm-text);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-md);
  line-height: var(--mm-line-height-tight);
  transition:
    opacity var(--mm-duration-base) var(--mm-ease-out),
    transform var(--mm-duration-base) var(--mm-ease-out);
}

@starting-style {
  :where(.mm-field__error) {
    opacity: 0;
    transform: translateY(calc(-1 * var(--mm-motion-distance)));
  }
}
</style>
