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

const editOpen = ref(false);
const deleteOpen = ref(false);
const deleted = ref(0);

function confirmDelete() {
  deleted.value++;
  deleteOpen.value = false;
}
</script>

<template>
  <section class="demo-section">
    <h2 class="demo-heading">Dialog</h2>
    <div class="demo-row">
      <DialogRoot v-model:open="editOpen">
        <DialogTrigger>Edit profile</DialogTrigger>
        <DialogContent>
          <DialogTitle>Edit profile</DialogTitle>
          <DialogDescription>
            Escape or a click outside closes this dialog.
          </DialogDescription>
          <div class="dialog-actions">
            <DialogClose variant="ghost">Cancel</DialogClose>
            <DialogClose variant="primary">Save</DialogClose>
          </div>
        </DialogContent>
      </DialogRoot>

      <DialogRoot v-model:open="deleteOpen" alert>
        <DialogTrigger variant="danger">Delete project</DialogTrigger>
        <DialogContent>
          <DialogTitle>Delete this project?</DialogTitle>
          <DialogDescription>
            This action cannot be undone. A click outside does not close this
            dialog.
          </DialogDescription>
          <div class="dialog-actions">
            <DialogClose variant="ghost">Cancel</DialogClose>
            <Button variant="danger" @click="confirmDelete">Delete</Button>
          </div>
        </DialogContent>
      </DialogRoot>
    </div>
    <p class="demo-note">
      editOpen: {{ editOpen }} · deleteOpen: {{ deleteOpen }} · deleted:
      {{ deleted }}
    </p>
  </section>
</template>

<style scoped>
.dialog-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: var(--mm-space-2);
}
</style>
