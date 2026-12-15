<script setup lang="ts">
import { data } from "./meta.data";
import DialogExample from "./demos/dialog/DialogExample.vue";
import DialogAlert from "./demos/dialog/DialogAlert.vue";
</script>

# Dialog

A modal dialog built from parts that share state through `DialogRoot`. It uses the native `<dialog>` element, so the browser handles the top layer, the inert page behind and focus.

## Example

<div :class="$style.demo" class="vp-raw">
  <DialogExample />
</div>

<<< ./demos/dialog/DialogExample.vue

## Alert dialog

Add `alert` to `DialogRoot` for confirmations. The dialog gets `role="alertdialog"`, and a click outside no longer closes it, so a stray click can't dismiss the question. Escape still closes it.

<div :class="$style.demo" class="vp-raw">
  <DialogAlert />
</div>

<<< ./demos/dialog/DialogAlert.vue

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
</style>
