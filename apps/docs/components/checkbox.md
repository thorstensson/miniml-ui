<script setup lang="ts">
import { data } from "./meta.data";
import CheckboxExample from "./demos/checkbox/CheckboxExample.vue";
import CheckboxDisabled from "./demos/checkbox/CheckboxDisabled.vue";
import CheckboxParent from "./demos/checkbox/CheckboxParent.vue";
import CheckboxGroupDisabled from "./demos/checkbox/CheckboxGroupDisabled.vue";
</script>

# Checkbox

A native checkbox with its label. Use `Checkbox` on its own, or several inside a `CheckboxGroup`, which can have a parent checkbox that checks or unchecks the others.

## Example

<div :class="$style.demo" class="vp-raw">
  <CheckboxExample />
</div>

<<< ./demos/checkbox/CheckboxExample.vue

Click the box or the text. `v-model` is optional and holds a boolean: the first checkbox has none and keeps its own state, the second shows its `v-model`.

## Disabled

<div :class="$style.demo" class="vp-raw">
  <CheckboxDisabled />
</div>

<<< ./demos/checkbox/CheckboxDisabled.vue

A disabled checkbox can't be changed, and Tab skips it.

## Group with a parent checkbox

`CheckboxGroup` renders a `<fieldset>` with its `legend`. Its `v-model` holds the `value`s of the checked checkboxes, and its `name` goes to every checkbox in it. A `Checkbox` with `parent` shows whether all, some or none of the group's `allValues` are checked.

<div :class="$style.demo" class="vp-raw">
  <CheckboxParent />
</div>

<<< ./demos/checkbox/CheckboxParent.vue

The parent is mixed while only some are checked. Clicking it checks every enabled checkbox, or unchecks them when they are all checked already. A disabled checkbox keeps its state: here Security alerts stays checked, so after unchecking the others the parent is mixed, not unchecked. On submit, each checked value is sent under `notify`; the parent sends nothing, and the browser leaves the disabled Security alerts out.

## Disabled group

<div :class="$style.demo" class="vp-raw">
  <CheckboxGroupDisabled />
</div>

<<< ./demos/checkbox/CheckboxGroupDisabled.vue

`disabled` on the group disables the fieldset, and with it every checkbox inside.

## Keyboard

| Key | Action |
| --- | --- |
| `Tab` | Moves to the next checkbox. Disabled checkboxes are skipped. |
| `Space` | Checks or unchecks the focused checkbox. On a parent, does the same as a click. |

## Accessibility

- Each `Checkbox` is a native `<input type="checkbox">`, styled with `appearance: none`, inside a `<label>` with its text. The label names the checkbox, and a click on the text toggles it.
- `CheckboxGroup` is a `<fieldset>`, named by its `<legend>`.
- The parent checkbox points at the checkboxes it controls with `aria-controls`. Its mixed state is the input's native `indeterminate`, drawn as a dash.
- Disabled checkboxes use the input's native `disabled`; a disabled group uses the fieldset's.

## API

### Checkbox

<p v-html="data.Checkbox.description" />

<PropsTable component="Checkbox" :level="4" />

#### Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `boolean` | Emitted when a checkbox on its own is checked or unchecked. Used by `v-model`. Inside a CheckboxGroup, the group emits instead. |

### CheckboxGroup

<p v-html="data.CheckboxGroup.description" />

<PropsTable component="CheckboxGroup" :level="4" />

#### Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string[]` | Emitted when a checkbox in the group, or the parent, is checked or unchecked. Used by `v-model`. |

<style module>
.demo {
  padding: 1.5rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}
</style>
