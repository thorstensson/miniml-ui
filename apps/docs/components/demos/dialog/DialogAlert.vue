<script setup lang="ts">
import { ref } from "vue";
import {
  Button,
  DialogRoot,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "miniml-ui";

const open = ref(false);
const deleted = ref(0);

function confirmDelete() {
  deleted.value++;
  open.value = false;
}
</script>

<template>
  <DialogRoot v-model:open="open" alert>
    <DialogTrigger variant="danger">Delete project</DialogTrigger>
    <DialogContent>
      <!-- ignore-header keeps this title out of the docs outline;
           your app doesn't need it -->
      <DialogTitle class="ignore-header">Delete this project?</DialogTitle>
      <DialogDescription>This action cannot be undone.</DialogDescription>
      <div class="actions">
        <DialogClose variant="ghost">Cancel</DialogClose>
        <Button variant="danger" @click="confirmDelete">Delete</Button>
      </div>
    </DialogContent>
  </DialogRoot>
  <span class="note">Deleted: {{ deleted }}</span>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--mm-space-2);
}

.note {
  font-size: var(--mm-font-size-md);
  color: var(--mm-text-muted);
}
</style>
