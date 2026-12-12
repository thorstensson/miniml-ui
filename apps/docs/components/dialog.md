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
import { data } from "./meta.data";

const editOpen = ref(false);
const deleteOpen = ref(false);
const deleted = ref(0);

function confirmDelete() {
  deleted.value++;
  deleteOpen.value = false;
}
</script>

# Dialog

A modal dialog built from parts that share state through `DialogRoot`. It uses the native `<dialog>` element, so the browser handles the top layer, the inert page behind and focus.

## Example

<div :class="$style.demo" class="vp-raw">
  <DialogRoot v-model:open="editOpen">
    <DialogTrigger>Edit profile</DialogTrigger>
    <DialogContent>
      <DialogTitle class="ignore-header">Edit profile</DialogTitle>
      <DialogDescription>
        Escape or a click outside closes this dialog.
      </DialogDescription>
      <div :class="$style.actions">
        <DialogClose variant="ghost">Cancel</DialogClose>
        <DialogClose variant="primary">Save</DialogClose>
      </div>
    </DialogContent>
  </DialogRoot>
</div>

```vue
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
      <DialogTitle>Edit profile</DialogTitle>
      <DialogDescription>
        Escape or a click outside closes this dialog.
      </DialogDescription>
      <DialogClose variant="ghost">Cancel</DialogClose>
      <DialogClose variant="primary">Save</DialogClose>
    </DialogContent>
  </DialogRoot>
</template>
```

## Alert dialog

Add `alert` to `DialogRoot` for confirmations. The dialog gets `role="alertdialog"`, and a click outside no longer closes it, so a stray click can't dismiss the question. Escape still closes it.

<div :class="$style.demo" class="vp-raw">
  <DialogRoot v-model:open="deleteOpen" alert>
    <DialogTrigger variant="danger">Delete project</DialogTrigger>
    <DialogContent>
      <DialogTitle class="ignore-header">Delete this project?</DialogTitle>
      <DialogDescription>
        This action cannot be undone.
      </DialogDescription>
      <div :class="$style.actions">
        <DialogClose variant="ghost">Cancel</DialogClose>
        <Button variant="danger" @click="confirmDelete">Delete</Button>
      </div>
    </DialogContent>
  </DialogRoot>
  <span :class="$style.note">Deleted: {{ deleted }}</span>
</div>

```vue
<DialogRoot v-model:open="open" alert>
  <DialogTrigger variant="danger">Delete project</DialogTrigger>
  <DialogContent>
    <DialogTitle>Delete this project?</DialogTitle>
    <DialogDescription>This action cannot be undone.</DialogDescription>
    <DialogClose variant="ghost">Cancel</DialogClose>
    <Button variant="danger" @click="confirmDelete">Delete</Button>
  </DialogContent>
</DialogRoot>
```

The Delete button is a plain `Button`: it runs your action, then closes the dialog by setting `open` to `false`.

## Accessibility

- The page behind the open dialog is inert, so keyboard and screen-reader users stay in the dialog.
- Focus moves into the dialog when it opens and returns to the trigger when it closes.
- `DialogTitle` names the dialog and `DialogDescription` describes it, through `aria-labelledby` and `aria-describedby`.
- Escape closes the dialog. A click outside closes it too, unless `alert` is set, in browsers that support the `closedby` attribute.

## API

### DialogRoot

<p v-html="data.DialogRoot.description" />

<PropsTable component="DialogRoot" :level="4" />

#### Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `boolean` | Emitted when the dialog opens or closes, through a part, Escape or a click outside. Used by `v-model:open`. |

### DialogTrigger

<p v-html="data.DialogTrigger.description" />

Accepts the [Button props](./button#api).

<PropsTable component="DialogTrigger" :level="4" />

### DialogContent

<p v-html="data.DialogContent.description" />

<PropsTable component="DialogContent" :level="4" />

### DialogTitle

<p v-html="data.DialogTitle.description" />

<PropsTable component="DialogTitle" :level="4" />

### DialogDescription

<p v-html="data.DialogDescription.description" />

<PropsTable component="DialogDescription" :level="4" />

### DialogClose

<p v-html="data.DialogClose.description" />

Accepts the [Button props](./button#api).

<PropsTable component="DialogClose" :level="4" />

<style module>
.demo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  padding: 1.5rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.5rem;
}

.note {
  font-size: 0.875rem;
  color: var(--vp-c-text-2);
}
</style>
