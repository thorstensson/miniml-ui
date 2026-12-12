<script lang="ts">
/**
 * Wraps the dialog's parts and shares the open state with them. It
 * renders nothing itself; every other Dialog part must sit inside it.
 */
export default {};
</script>

<script setup lang="ts">
import { computed, provide, ref, useId } from "vue";
import { DialogKey } from "./context";

export interface DialogRootProps {
  /**
   * For confirmations. Gives the dialog `role="alertdialog"` and stops
   * a click outside from closing it. Escape still closes it.
   */
  alert?: boolean;
}

defineOptions({ name: "MinimlDialogRoot" });

const { alert = false } = defineProps<DialogRootProps>();

/**
 * Whether the dialog is open. Bind it with `v-model:open`: your
 * component owns the state, and the parts update it when the user
 * opens or closes the dialog.
 */
const open = defineModel<boolean>("open", { required: true });

defineSlots<{
  /** The dialog's parts, usually a DialogTrigger and a DialogContent. */
  default(): unknown;
}>();

const titleId = useId();
const descriptionId = useId();
const hasTitle = ref(false);
const hasDescription = ref(false);

provide(DialogKey, {
  open: computed(() => open.value),
  alert: computed(() => alert),
  titleId,
  descriptionId,
  hasTitle: computed(() => hasTitle.value),
  hasDescription: computed(() => hasDescription.value),
  setHasTitle: (value) => (hasTitle.value = value),
  setHasDescription: (value) => (hasDescription.value = value),
  show: () => (open.value = true),
  close: () => (open.value = false),
});
</script>

<template>
  <slot />
</template>
