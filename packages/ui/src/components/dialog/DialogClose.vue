<script lang="ts">
/**
 * A button that closes the dialog, for example a Cancel button inside
 * DialogContent. It renders a Button, so Button props such as
 * `variant` pass through.
 */
export default {};
</script>

<script setup lang="ts">
import MinimlButton from "../button/MinimlButton.vue";
import { useDialogContext } from "./context";

defineOptions({ name: "MinimlDialogClose" });

defineSlots<{
  /** The button's label. */
  default(): unknown;
}>();

const dialog = useDialogContext("DialogClose");
</script>

<template>
  <!-- Button props such as variant and size fall through to MinimlButton -->
  <MinimlButton @click="dialog.close">
    <slot />
  </MinimlButton>
</template>
