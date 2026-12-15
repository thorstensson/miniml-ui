<script setup lang="ts">
import { ref } from "vue";
import {
  DialogRoot,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "miniml-ui";

const open = ref(false);
</script>

<template>
  <DialogRoot v-model:open="open">
    <DialogTrigger>Edit profile</DialogTrigger>
    <DialogContent>
      <!-- ignore-header keeps this title out of the docs outline;
           your app doesn't need it -->
      <DialogTitle class="ignore-header">Edit profile</DialogTitle>
      <DialogDescription>
        Escape or a click outside closes this dialog.
      </DialogDescription>
      <div class="actions">
        <DialogClose variant="ghost">Cancel</DialogClose>
        <DialogClose variant="primary">Save</DialogClose>
      </div>
    </DialogContent>
  </DialogRoot>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--mm-space-2);
}
</style>
