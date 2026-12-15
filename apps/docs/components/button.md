<script setup lang="ts">
import { data } from "./meta.data";
import ButtonVariants from "./demos/button/ButtonVariants.vue";
import ButtonSizes from "./demos/button/ButtonSizes.vue";
import ButtonLoading from "./demos/button/ButtonLoading.vue";
import ButtonDisabled from "./demos/button/ButtonDisabled.vue";
import ButtonLink from "./demos/button/ButtonLink.vue";
</script>

# Button

<p v-html="data.Button.description" />

## Variants

<div :class="$style.demo" class="vp-raw">
  <ButtonVariants />
</div>

<<< ./demos/button/ButtonVariants.vue

## Sizes

`size` sets the padding, font size and minimum height: `sm`, `md` (the default) or `lg`. Long labels wrap instead of overflowing.

<div :class="$style.demo" class="vp-raw">
  <ButtonSizes />
</div>

<<< ./demos/button/ButtonSizes.vue

## Loading

<div :class="$style.demo" class="vp-raw">
  <ButtonLoading />
</div>

<<< ./demos/button/ButtonLoading.vue

## Disabled

`disabled` disables the button and removes it from the tab order.

<div :class="$style.demo" class="vp-raw">
  <ButtonDisabled />
</div>

<<< ./demos/button/ButtonDisabled.vue

## As a link

With `as`, `Button` renders another element or component with the same look, such as `a` for a link. Attributes such as `href` and `target` pass through to it. A disabled link gets `aria-disabled="true"` and `tabindex="-1"`, and a click on it does nothing.

<div :class="$style.demo" class="vp-raw">
  <ButtonLink />
</div>

<<< ./demos/button/ButtonLink.vue

With Vue Router, pass `RouterLink` to `as` and the route to `to`. This site has no router, so this example is code only:

```vue
<script setup lang="ts">
import { RouterLink } from "vue-router";
import { Button } from "miniml-ui";
</script>

<template>
  <Button :as="RouterLink" to="/settings">Settings</Button>
</template>
```

## API

<PropsTable component="Button" />

### Events

| Event | Payload | Description |
| --- | --- | --- |
| `click` | `MouseEvent` | Fires on click. Not emitted while `disabled` or `loading`. |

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
