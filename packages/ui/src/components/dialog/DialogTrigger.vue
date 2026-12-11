<script setup lang="ts">
import MinimlButton from "../MinimlButton.vue";
import { useDialogContext } from "./context";

defineOptions({ name: "MinimlDialogTrigger" });

const dialog = useDialogContext("DialogTrigger");
</script>

<template>
  <!-- Button props such as variant and size fall through to MinimlButton -->
  <MinimlButton @click="dialog.show">
    <slot />
  </MinimlButton>
</template>
