<script setup lang="ts">
import { data } from "./meta.data";
import SwitchExample from "./demos/switch/SwitchExample.vue";
import SwitchDisabled from "./demos/switch/SwitchDisabled.vue";
import SwitchForm from "./demos/switch/SwitchForm.vue";
</script>

# Switch

An on/off switch with its label. It is a native checkbox that screen readers announce as a switch, on or off.

## Example

<div :class="$style.demo" class="vp-raw">
  <SwitchExample />
</div>

<<< ./demos/switch/SwitchExample.vue

Click the switch or the text. `v-model` is optional and holds a boolean: the first switch has none and keeps its own state, the second shows its `v-model`.

## Disabled

<div :class="$style.demo" class="vp-raw">
  <SwitchDisabled />
</div>

<<< ./demos/switch/SwitchDisabled.vue

A disabled switch can't be changed, and Tab skips it.

## Grouped in a form

<div :class="$style.demo" class="vp-raw">
  <SwitchForm />
</div>

<<< ./demos/switch/SwitchForm.vue

There is no group component: a plain `<fieldset>` with a `<legend>` groups related switches. On submit, a switch that is on sends its `value` under its `name`, and one without a `value` sends `on`. A switch that is off sends nothing.

## Keyboard

| Key | Action |
| --- | --- |
| `Tab` | Moves to the next switch. Disabled switches are skipped. |
| `Space` | Turns the focused switch on or off. |

## Accessibility

- Each `Switch` is a native `<input type="checkbox">` with `role="switch"`, styled with `appearance: none`, inside a `<label>` with its text. The label names the switch, and a click on the text toggles it.
- The state is the input's native `checked`, so there is no `aria-checked`. A switch has no mixed state.
- The label stays the same when the switch turns on or off.
- Disabled switches use the input's native `disabled`.
- In forced colours mode (such as Windows High Contrast), the thumb keeps a system colour, and its position shows whether the switch is on or off.

## API

<p v-html="data.Switch.description" />

<PropsTable component="Switch" />

### Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `boolean` | Emitted when the switch turns on or off. Used by `v-model`. |

<style module>
.demo {
  padding: 1.5rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}
</style>
