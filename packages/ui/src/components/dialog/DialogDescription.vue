<script lang="ts">
/**
 * Supporting text for the dialog. While it is mounted, screen readers
 * announce it together with the title, through `aria-describedby`.
 */
export default {};
</script>

<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import { useDialogContext } from "./context";

export interface DialogDescriptionProps {
  /**
   * Element to render. Use `div` when the description holds block
   * content such as a list, which a `p` cannot contain.
   */
  as?: string;
}

defineOptions({ name: "MinimlDialogDescription" });

const { as = "p" } = defineProps<DialogDescriptionProps>();

defineSlots<{
  /** The description text. */
  default(): unknown;
}>();

const dialog = useDialogContext("DialogDescription");

onMounted(() => dialog.setHasDescription(true));
onUnmounted(() => dialog.setHasDescription(false));
</script>

<template>
  <component :is="as" :id="dialog.descriptionId" class="mm-dialog__description">
    <slot />
  </component>
</template>

<style>
:where(.mm-dialog__description) {
  margin: 0 0 var(--mm-space-4);
  font-size: var(--mm-font-size-md);
  color: var(--mm-text-muted);
}
</style>
