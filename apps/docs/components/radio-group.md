<script setup lang="ts">
import { data } from "./meta.data";
import RadioGroupExample from "./demos/radio-group/RadioGroupExample.vue";
import RadioGroupRequired from "./demos/radio-group/RadioGroupRequired.vue";
import RadioGroupDisabledRadio from "./demos/radio-group/RadioGroupDisabledRadio.vue";
import RadioGroupDisabled from "./demos/radio-group/RadioGroupDisabled.vue";
</script>

# Radio Group

A set of native radios to choose one from. Each `Radio` has its own label, and the `RadioGroup` around them holds the choice.

## Example

<div :class="$style.demo" class="vp-raw">
  <RadioGroupExample />
</div>

<<< ./demos/radio-group/RadioGroupExample.vue

Click a circle or its text. `v-model` is optional and holds the `value` of the chosen radio: without it, the group keeps the choice itself. Nothing is chosen while it is `undefined`; to start with a choice, give it one of the values. Clicking the chosen radio again does not clear it.

## Required in a form

<div :class="$style.demo" class="vp-raw">
  <RadioGroupRequired />
</div>

<<< ./demos/radio-group/RadioGroupRequired.vue

Submit with nothing chosen: the browser shows its own message, and the form is not submitted. Once a radio is chosen, its `value` is sent under the group's `name`. Without `required`, a group with nothing chosen sends nothing.

## One disabled radio

<div :class="$style.demo" class="vp-raw">
  <RadioGroupDisabledRadio />
</div>

<<< ./demos/radio-group/RadioGroupDisabledRadio.vue

A disabled radio can't be chosen, and the arrow keys skip it.

## Disabled group

<div :class="$style.demo" class="vp-raw">
  <RadioGroupDisabled />
</div>

<<< ./demos/radio-group/RadioGroupDisabled.vue

`disabled` on the group disables the fieldset, and with it every radio inside. Tab skips the group.

## Keyboard

| Key | Action |
| --- | --- |
| `Tab` | Moves into the group, to the chosen radio, or to the first one when nothing is chosen. Pressed again, moves out of the group. |
| `Down` `Right` | Moves to the next radio and chooses it. From the last, goes to the first. |
| `Up` `Left` | Moves to the previous radio and chooses it. From the first, goes to the last. |
| `Space` | Chooses the focused radio, if it is not chosen yet. |

## Accessibility

- Each `Radio` is a native `<input type="radio">`, styled with `appearance: none`, inside a `<label>` with its text. The label names the radio, and a click on the text chooses it.
- `RadioGroup` is a `<fieldset>` with `role="radiogroup"`, named by its `<legend>`.
- The browser moves between radios that share a `name`. Without a `name`, the group generates one, so the arrow keys always work.
- Disabled radios use the input's native `disabled`; a disabled group uses the fieldset's.
- In forced colours mode (such as Windows High Contrast), the dot keeps a system colour, so the choice stays visible.

## API

### RadioGroup

<p v-html="data.RadioGroup.description" />

<PropsTable component="RadioGroup" :level="4" />

#### Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string` | Emitted when a radio is chosen, with its `value`. Used by `v-model`. |

### Radio

<p v-html="data.Radio.description" />

<PropsTable component="Radio" :level="4" />

<style module>
.demo {
  padding: 1.5rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}
</style>
