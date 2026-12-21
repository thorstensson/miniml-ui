<script lang="ts">
/**
 * Holds one form field: a FieldLabel, a FieldControl, and optionally a
 * FieldDescription and a FieldError. It connects their ids, so the label
 * names the control and screen readers read the description and error
 * with it.
 */
export default {};
</script>

<script setup lang="ts">
import { computed, provide, ref, useId } from "vue";
import { FieldKey } from "./context";

export interface FieldRootProps {
  /**
   * Your own error message, such as one from a server. It shows at once
   * and replaces the browser's message. It does not stop the form from
   * submitting.
   */
  error?: string;
  /**
   * The word screen readers say before the error message. It is hidden
   * visually.
   */
  errorPrefix?: string;
}

defineOptions({ name: "MinimlFieldRoot" });

const { error = "", errorPrefix = "Error" } = defineProps<FieldRootProps>();

defineSlots<{
  /** The field's parts. */
  default(): unknown;
}>();

const controlId = useId();
const descriptionId = useId();
const errorId = useId();
const hasDescription = ref(false);
const hasError = ref(false);
const nativeMessage = ref("");

provide(FieldKey, {
  controlId,
  descriptionId,
  errorId,
  message: computed(() => error || nativeMessage.value),
  errorPrefix: computed(() => errorPrefix),
  hasDescription: computed(() => hasDescription.value),
  hasError: computed(() => hasError.value),
  setHasDescription: (value) => (hasDescription.value = value),
  setHasError: (value) => (hasError.value = value),
  setNativeMessage: (message) => (nativeMessage.value = message),
});
</script>

<template>
  <div class="mm-field">
    <slot />
  </div>
</template>

<style>
:where(.mm-field) {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-2);
}
</style>
