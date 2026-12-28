<script setup lang="ts">
import { data } from "./meta.data";
import SelectExample from "./demos/select/SelectExample.vue";
import SelectRequired from "./demos/select/SelectRequired.vue";
import SelectGroups from "./demos/select/SelectGroups.vue";
import SelectDisabled from "./demos/select/SelectDisabled.vue";
</script>

# Select

A native `<select>` to choose one option from a list. Each `SelectOption` holds text, with an image or SVG beside it if you like, such as a flag.

## Example

<div :class="$style.demo" class="vp-raw">
  <SelectExample />
</div>

<<< ./demos/select/SelectExample.vue

The logo stands in for a flag. `v-model` is optional and holds the `value` of the chosen option: without it, the select keeps the choice itself. Nothing is chosen while it is `undefined`, and the `placeholder` shows. To start with a choice, give it one of the values.

`FieldRoot` and `FieldLabel` give the select its label. Outside a [Field](./field), use a `<label>` with `for` and an `id` on the select, or an `aria-label`.

## Browser support

The styled list, with images in it, needs a browser that supports `appearance: base-select`: Chrome and Edge from version 135, and Safari from version 27. Other browsers, Firefox among them, show their own list with the text only, and the closed box looks the same without the image. Everything else works in both.

So always write the option's text, and use images only as decoration, with an empty `alt`.

## Required in a form

<div :class="$style.demo" class="vp-raw">
  <SelectRequired />
</div>

<<< ./demos/select/SelectRequired.vue

Submit with nothing chosen: `FieldError` shows the browser's message, and the form is not submitted. Once an option is chosen, the message goes away, and the option's `value` is sent under the select's `name`. Outside a Field, the browser shows the message in its own bubble.

Give a `required` select a `placeholder`. It can't be chosen, so it never counts as an answer.

## Groups and a disabled option

<div :class="$style.demo" class="vp-raw">
  <SelectGroups />
</div>

<<< ./demos/select/SelectGroups.vue

Group options with a native `<optgroup>` and its `label`. A disabled option can't be chosen.

## Disabled

<div :class="$style.demo" class="vp-raw">
  <SelectDisabled />
</div>

<<< ./demos/select/SelectDisabled.vue

A disabled select can't be opened, and Tab skips it.

## Keyboard

The browser handles the keyboard, and the keys differ a little between browsers and operating systems. In Chrome, with the styled list:

| Key | Action |
| --- | --- |
| `Tab` | Moves to the select. A disabled select is skipped. |
| `Space` or an arrow key | Opens the list, without changing the choice. |
| `Down` `Up` | In the open list, moves to the next or previous option. |
| `Enter` | In the open list, chooses the option and closes the list. On the closed select, submits the form. |
| `Escape` | Closes the list, without changing the choice. |

## Accessibility

- `Select` is a native `<select>` and `SelectOption` a native `<option>`, so the browser tells screen readers what they are and which option is chosen.
- Inside a Field, `FieldLabel` names the select, and the description and error are read with it.
- While its Field has an error, the select has `aria-invalid="true"` and a red border.
- The chosen option is marked with a tick in the styled list, not by colour alone.
- With reduced motion, the list fades in without sliding.

## API

### Select

<p v-html="data.Select.description" />

<PropsTable component="Select" :level="4" />

#### Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string` | Emitted when an option is chosen, with its `value`. Used by `v-model`. |

### SelectOption

<p v-html="data.SelectOption.description" />

<PropsTable component="SelectOption" :level="4" />

<style module>
.demo {
  padding: 1.5rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}
</style>
