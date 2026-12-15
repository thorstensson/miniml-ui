<script setup lang="ts">
import { data } from "./meta.data";
import TabsExample from "./demos/tabs/TabsExample.vue";
import TabsManual from "./demos/tabs/TabsManual.vue";
import TabsVertical from "./demos/tabs/TabsVertical.vue";
import TabsMounted from "./demos/tabs/TabsMounted.vue";
</script>

# Tabs

A set of panels, one shown at a time, built from parts that share state through `TabsRoot`. Arrow keys move between the tabs, following the [WAI-ARIA tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).

## Example

<div :class="$style.demo" class="vp-raw">
  <TabsExample />
</div>

<<< ./demos/tabs/TabsExample.vue

`v-model` holds the `value` of the selected tab. Start it at the value of a tab that is not disabled: the selected tab is the one keyboard users reach the list through.

## Manual activation

By default a tab is selected as soon as it gets focus. With `activation="manual"`, arrow keys only move focus and Enter or Space selects. Use it when showing a panel is slow, for example when it loads data, so moving across the tabs doesn't load every panel on the way.

<div :class="$style.demo" class="vp-raw">
  <TabsManual />
</div>

<<< ./demos/tabs/TabsManual.vue

## Vertical

With `orientation="vertical"`, Up and Down move between the tabs, and the list stacks. `TabsRoot` renders no element, so place the list and the panels side by side in your own layout.

<div :class="$style.demo" class="vp-raw">
  <TabsVertical />
</div>

<<< ./demos/tabs/TabsVertical.vue

## Panels stay mounted

Panels of unselected tabs stay mounted, only hidden, so a form field in a panel keeps what the user typed. Type a name, switch to Password and come back: the name is still there. The input has no `v-model`, so nothing but the mounted panel keeps the text.

<div :class="$style.demo" class="vp-raw">
  <TabsMounted />
</div>

<<< ./demos/tabs/TabsMounted.vue

## Keyboard

| Key | Action |
| --- | --- |
| `Tab` | Moves into the list, onto the selected tab. From the list, moves to the selected panel. |
| `Right` / `Left` | Next / previous tab, wrapping at the ends. Up and Down when vertical. |
| `Home` / `End` | First / last tab. |
| `Enter` / `Space` | Selects the focused tab, with `activation="manual"`. |

Disabled tabs are skipped.

## Accessibility

- `TabsList` has `role="tablist"`; name it with `aria-label`, or `aria-labelledby` when a visible heading already does.
- Each `TabsTrigger` is a `role="tab"` button with `aria-selected`, and points at its panel with `aria-controls`. Only the selected tab is in the page's tab order.
- Each `TabsContent` is a `role="tabpanel"` named by its tab through `aria-labelledby`. It has `tabindex="0"`, so it can be reached from the list even when it holds nothing focusable.
- Panels of unselected tabs stay mounted but `hidden`, so every `aria-controls` points at a panel that exists, and form fields keep their values.

## API

### TabsRoot

<p v-html="data.TabsRoot.description" />

<PropsTable component="TabsRoot" :level="4" />

#### Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:modelValue` | `string` | Emitted when a tab is selected, by click, Enter or Space, or by focus with automatic activation. Used by `v-model`. |

### TabsList

<p v-html="data.TabsList.description" />

<PropsTable component="TabsList" :level="4" />

### TabsTrigger

<p v-html="data.TabsTrigger.description" />

<PropsTable component="TabsTrigger" :level="4" />

### TabsContent

<p v-html="data.TabsContent.description" />

<PropsTable component="TabsContent" :level="4" />

<style module>
.demo {
  padding: 1.5rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}
</style>
