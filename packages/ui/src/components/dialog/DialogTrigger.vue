<script lang="ts">
/**
 * A button that opens the dialog. It renders a Button, so Button props
 * such as `variant`, `size` and `disabled` pass through.
 */
export default {};
</script>

<script setup lang="ts">
import MinimlButton from "../button/MinimlButton.vue";
import { useDialogContext } from "./context";

defineOptions({ name: "MinimlDialogTrigger" });

defineSlots<{
  /** The button's label. */
  default(): unknown;
}>();

const dialog = useDialogContext("DialogTrigger");
</script>

<template>
  <!-- Button props such as variant and size fall through to MinimlButton -->
  <MinimlButton @click="dialog.show">
    <slot />
  </MinimlButton>
</template>
