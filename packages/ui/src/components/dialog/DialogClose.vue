<script setup lang="ts">
import MinimlButton from "../MinimlButton.vue";
import { useDialogContext } from "./context";

defineOptions({ name: "MinimlDialogClose" });

const dialog = useDialogContext("DialogClose");
</script>

<template>
  <!-- Button props such as variant and size fall through to MinimlButton -->
  <MinimlButton @click="dialog.close">
    <slot />
  </MinimlButton>
</template>
