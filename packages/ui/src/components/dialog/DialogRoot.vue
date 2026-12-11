<script setup lang="ts">
import { computed, provide, ref, useId } from "vue";
import { DialogKey } from "./context";

export interface DialogRootProps {
  /** Alert dialog for confirmations: role="alertdialog", no light dismiss. */
  alert?: boolean;
}

defineOptions({ name: "MinimlDialogRoot" });

const { alert = false } = defineProps<DialogRootProps>();

// v-model:open only: the parent always owns the state
const open = defineModel<boolean>("open", { required: true });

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
