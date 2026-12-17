<script setup lang="ts">
import { data } from "./meta.data";
import AccordionExample from "./demos/accordion/AccordionExample.vue";
import AccordionMultiple from "./demos/accordion/AccordionMultiple.vue";
import AccordionDisabled from "./demos/accordion/AccordionDisabled.vue";
import AccordionMounted from "./demos/accordion/AccordionMounted.vue";
</script>

# Accordion

A stack of headings that each open and close a panel below them, built from parts that share state through `AccordionRoot`. It follows the [WAI-ARIA accordion pattern](https://www.w3.org/WAI/ARIA/apg/patterns/accordion/).

## Example

<div :class="$style.demo" class="vp-raw">
  <AccordionExample />
</div>

<<< ./demos/accordion/AccordionExample.vue

Opening an item closes the one that was open. The open item closes when its heading is clicked again, so all items can be closed. `v-model` is optional: without it, the accordion keeps the state itself.

## Multiple, with v-model

With `multiple`, several items can be open at once. `v-model` holds the `value`s of the open items, always as an array, also without `multiple`. Bind it to read the state, or to open and close items from your own code, as the buttons here do.

<div :class="$style.demo" class="vp-raw">
  <AccordionMultiple />
</div>

<<< ./demos/accordion/AccordionMultiple.vue

## Disabled item

A disabled item can't be opened or closed from its own heading, and Tab skips the heading. Its open state still follows `v-model`: your code can open or close it, and without `multiple`, opening another item closes it.

<div :class="$style.demo" class="vp-raw">
  <AccordionDisabled />
</div>

<<< ./demos/accordion/AccordionDisabled.vue

## Panels stay mounted

Closed panels stay mounted, only hidden, so a form field in a panel keeps what the user typed. Type a name, close Account and open it again: the name is still there. The input has no `v-model`, so nothing but the mounted panel keeps the text.

<div :class="$style.demo" class="vp-raw">
  <AccordionMounted />
</div>

<<< ./demos/accordion/AccordionMounted.vue

## Keyboard

| Key | Action |
| --- | --- |
| `Tab` | Moves through the headings and anything focusable in the open panels. Disabled headings are skipped. |
| `Enter` / `Space` | Opens or closes the item of the focused heading. |

## Accessibility

- Each `AccordionTrigger` is a button, and the only element inside a heading. The heading is an `h3` by default; set `headingLevel` on `AccordionRoot` to the level that fits your page's outline.
- The button has `aria-expanded`, and points at its panel with `aria-controls`.
- Each `AccordionContent` has `role="region"`, named by its button through `aria-labelledby`.
- Closed panels stay mounted but `hidden`, so every `aria-controls` points at a panel that exists.
- A disabled item uses the button's native `disabled`, so it can't be focused.
- With reduced motion, the panel fades in without sliding, and the chevron turns without animation.

## API

### AccordionRoot

<p v-html="data.AccordionRoot.description" />

<PropsTable component="AccordionRoot" :level="4" />

#### Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string[]` | Emitted when an item opens or closes, by click, Enter or Space. Used by `v-model`. |

### AccordionItem

<p v-html="data.AccordionItem.description" />

<PropsTable component="AccordionItem" :level="4" />

### AccordionTrigger

<p v-html="data.AccordionTrigger.description" />

<PropsTable component="AccordionTrigger" :level="4" />

### AccordionContent

<p v-html="data.AccordionContent.description" />

<PropsTable component="AccordionContent" :level="4" />

<style module>
.demo {
  padding: 1.5rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}
</style>
