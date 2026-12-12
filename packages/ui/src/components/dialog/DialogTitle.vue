<script lang="ts">
/**
 * The dialog's heading. While it is mounted, it names the dialog for
 * screen readers through `aria-labelledby`, so every dialog should
 * have one.
 */
export default {};
</script>

<script setup lang="ts">
import { onMounted, onUnmounted } from "vue";
import { useDialogContext } from "./context";

export interface DialogTitleProps {
  /**
   * Heading element to render. Change the level to fit the heading
   * outline of the page around the dialog.
   */
  as?: string;
}

defineOptions({ name: "MinimlDialogTitle" });

const { as = "h2" } = defineProps<DialogTitleProps>();

defineSlots<{
  /** The title text. */
  default(): unknown;
}>();

const dialog = useDialogContext("DialogTitle");

onMounted(() => dialog.setHasTitle(true));
onUnmounted(() => dialog.setHasTitle(false));
</script>

<template>
  <component :is="as" :id="dialog.titleId" class="mm-dialog__title">
    <slot />
  </component>
</template>

<style>
:where(.mm-dialog__title) {
  margin: 0 0 var(--mm-space-2);
  font-size: var(--mm-font-size-lg);
  font-weight: var(--mm-font-weight-medium);
  line-height: var(--mm-line-height-tight);
}
</style>
