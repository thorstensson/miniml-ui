<script setup lang="ts">
import { data } from "./meta.data";
import FieldExample from "./demos/field/FieldExample.vue";
import FieldValidation from "./demos/field/FieldValidation.vue";
import FieldServerError from "./demos/field/FieldServerError.vue";
import FieldTextarea from "./demos/field/FieldTextarea.vue";
import FieldDisabled from "./demos/field/FieldDisabled.vue";
import FieldWithButton from "./demos/field/FieldWithButton.vue";
</script>

# Field

A text input with its label, description and error message, built from parts that share state through `FieldRoot`. The input is native, and so are its checks, such as `required` and `type="email"`.

## Example

<div :class="$style.demo" class="vp-raw">
  <FieldExample />
</div>

<<< ./demos/field/FieldExample.vue

Click the label: the input gets focus. `v-model` is optional and holds a string: without it, the input keeps the value itself. Attributes such as `type`, `name` and `autocomplete` go on `FieldControl`, which passes them to the input.

## Checked on submit

Add the browser's own checks to `FieldControl`, such as `required`, `type` or `pattern`, and a `FieldError` for the message.

<div :class="$style.demo" class="vp-raw">
  <FieldValidation />
</div>

<<< ./demos/field/FieldValidation.vue

No message shows before the first submit. Submit the empty form: each field shows the browser's message in `FieldError`, in place of the browser's bubble, and the first invalid field gets focus. From then on the field is checked again as you type, so the message goes away once the value is valid. The browser writes the message, in its own language.

## Your own error

Pass your own message to `FieldRoot` with `error`, for example an answer from a server.

<div :class="$style.demo" class="vp-raw">
  <FieldServerError />
</div>

<<< ./demos/field/FieldServerError.vue

Type "admin" and press Check. Your `error` shows at once and replaces the browser's message. It stays until you clear it, as this demo does when you type, and it does not stop the form from submitting.

## Textarea

<div :class="$style.demo" class="vp-raw">
  <FieldTextarea />
</div>

<<< ./demos/field/FieldTextarea.vue

`as="textarea"` renders a `<textarea>`. It can be made taller by dragging its corner.

## Disabled

<div :class="$style.demo" class="vp-raw">
  <FieldDisabled />
</div>

<<< ./demos/field/FieldDisabled.vue

A disabled field can't be changed, and Tab skips it.

## Next to a button

<div :class="$style.demo" class="vp-raw">
  <FieldWithButton />
</div>

<<< ./demos/field/FieldWithButton.vue

A one-line input is as tall as a medium `Button`: 2.25rem (36px, at the usual 16px root font size).

## Keyboard

| Key | Action |
| --- | --- |
| `Tab` | Moves to the next field. Disabled fields are skipped. |
| `Enter` | In a one-line input, submits the form. In a textarea, starts a new line. |

## Accessibility

- `FieldLabel` is a native `<label>` for the control: it names the control, and a click on it focuses the control.
- The control's `aria-describedby` points at the description and then the error, each only while it is on the page.
- While there is an error, the control has `aria-invalid="true"` and a red border.
- Screen readers hear "Error:" before the message. The word is hidden visually; change it with `errorPrefix` on `FieldRoot`, for example to translate it.
- When a submit finds invalid fields, the first one in the form gets focus.
- With reduced motion, the error message fades in without sliding.

## API

### FieldRoot

<p v-html="data.FieldRoot.description" />

<PropsTable component="FieldRoot" :level="4" />

### FieldLabel

<p v-html="data.FieldLabel.description" />

<PropsTable component="FieldLabel" :level="4" />

### FieldControl

<p v-html="data.FieldControl.description" />

<PropsTable component="FieldControl" :level="4" />

#### Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string` | Emitted on every input. Used by `v-model`. |

### FieldDescription

<p v-html="data.FieldDescription.description" />

<PropsTable component="FieldDescription" :level="4" />

### FieldError

<p v-html="data.FieldError.description" />

<PropsTable component="FieldError" :level="4" />

<style module>
.demo {
  padding: 1.5rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}
</style>
