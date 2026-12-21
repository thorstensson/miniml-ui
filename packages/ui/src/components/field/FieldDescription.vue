<script lang="ts">
/**
 * Hint text for the field. While it is mounted, screen readers read it
 * with the control, through `aria-describedby`.
 */
export default {};
</script>

<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import { useFieldContext } from "./context";

defineOptions({ name: "MinimlFieldDescription" });

defineSlots<{
  /** The description text. */
  default(): unknown;
}>();

const field = useFieldContext("FieldDescription");

onMounted(() => field.setHasDescription(true));
onUnmounted(() => field.setHasDescription(false));
</script>

<template>
  <p :id="field.descriptionId" class="mm-field__description">
    <slot />
  </p>
</template>

<style>
:where(.mm-field__description) {
  margin: 0;
  color: var(--mm-text-muted);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-md);
  line-height: var(--mm-line-height-tight);
}
</style>
