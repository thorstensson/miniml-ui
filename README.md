# miniml-ui

A minimal, zero-dependency Vue 3 component library built on the [Nord](https://www.nordtheme.com/) palette.

> **Status:** major version zero (0.y.z). The API can change at any time. `Button`, `Dialog`, `Tabs`, `Navbar`, `Accordion`, `Checkbox`, `Switch`, `Radio Group`, `Select` and `Field` are shipped; more components will follow.

## Philosophy

- **Tokens first.** Components derive their styles from a small set of foundational Nord tokens rather than dozens of independent variables per component.
- **Compound components.** Components with several parts, such as `Dialog`, are split into parts you arrange in your own markup: `DialogRoot`, `DialogTrigger`, `DialogContent` and so on. The Root owns the state and shares it with its parts through `provide`/`inject`, so the parts connect wherever they sit, with no prop drilling.
- **Shared motion.** Every component uses the same timing and easing: short, subtle opacity and transform transitions, with reduced-motion support built in.
- **Progressive complexity.** A simple API for simple cases; more control only when you need it.
- **The 100% Details Rule.** Every component ships with keyboard interaction, focus-visible states, screen-reader labels, relevant states (loading, disabled, error…), narrow-width behavior and reduced-motion support.
- **Zero dependencies.** No component or motion libraries. Focus management and ARIA are owned by the library, and native platform features (`<dialog>`, CSS transitions, `@starting-style`) come first.

The full palette, theme roles and requirements are in [DESIGN_GUIDE.md](./DESIGN_GUIDE.md).

## Examples

### Button

```vue
<script setup lang="ts">
import { ref } from "vue";
import { Button } from "miniml-ui";

const saving = ref(false);
</script>

<template>
  <!-- Basic usage -->
  <Button>Save changes</Button>

  <!-- More control -->
  <Button variant="primary" :loading="saving" loading-label="Saving changes">
    Save changes
  </Button>
</template>
```

`Button` supports the `primary`, `secondary`, `ghost` and `danger` variants, the `sm`, `md` and `lg` sizes, and an `as` prop to render another element or component (for example `a` or `RouterLink`). While loading, it keeps focus and blocks clicks.

### Dialog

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
      <DialogDescription>Make changes to your profile.</DialogDescription>
      <DialogClose>Close</DialogClose>
    </DialogContent>
  </DialogRoot>
</template>
```

`Dialog` is built from parts that share state through `DialogRoot`, and is controlled with `v-model:open`. It uses the native `<dialog>` element opened with `showModal()`: the page behind becomes inert, focus moves into the dialog and returns to the trigger on close, and Escape or a click outside closes it. Add `alert` to `DialogRoot` for confirmations: the dialog gets `role="alertdialog"` and a click outside no longer closes it. `DialogTrigger` and `DialogClose` accept the `Button` props, such as `variant`.

### Tabs

```vue
<script setup lang="ts">
import { ref } from "vue";
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from "miniml-ui";

const tab = ref("profile");
</script>

<template>
  <TabsRoot v-model="tab">
    <TabsList aria-label="Account settings">
      <TabsTrigger value="profile">Profile</TabsTrigger>
      <TabsTrigger value="password">Password</TabsTrigger>
    </TabsList>

    <TabsContent value="profile">Your name and photo.</TabsContent>
    <TabsContent value="password">Change your password.</TabsContent>
  </TabsRoot>
</template>
```

`Tabs` is built from parts that share state through `TabsRoot`, and is controlled with `v-model`, which holds the `value` of the selected tab. It follows the WAI-ARIA tabs pattern: arrow keys move between the tabs, Home and End jump to the first and last, and only the selected tab is in the page's tab order. A tab is selected as soon as it gets focus; set `activation="manual"` to select with Enter or Space instead. `orientation="vertical"` switches the arrow keys to Up and Down. Panels of unselected tabs stay mounted but hidden.

### Navbar

```vue
<script setup lang="ts">
import {
  NavbarRoot,
  NavbarBrand,
  NavbarToggle,
  NavbarList,
  NavbarLink,
} from "miniml-ui";
</script>

<template>
  <NavbarRoot aria-label="Main">
    <NavbarBrand>
      <a href="/">miniml-ui</a>
    </NavbarBrand>
    <NavbarToggle />
    <NavbarList>
      <NavbarLink href="/" aria-current="page">Home</NavbarLink>
      <NavbarLink href="/components">Components</NavbarLink>
      <NavbarLink href="/about">About</NavbarLink>
    </NavbarList>
  </NavbarRoot>
</template>
```

`Navbar` is built from parts that share state through `NavbarRoot`, which renders a `<nav>`. The links sit in a row next to the brand and collapse behind a menu button when the window is narrower than the `breakpoint`: `sm` 40rem (640px), `md` 48rem (768px) or `lg` 64rem (1024px, the default), with pixels at the browser's default 16px font size. The menu button is a disclosure button with `aria-expanded`, and the links are a plain list moved through with Tab. Escape, a click outside, focus leaving the navbar or following a link closes the open panel. Mark the current page with `aria-current="page"`. `NavbarLink` takes an `as` prop, for example `RouterLink`, and `v-model:open` is optional.

### Accordion

```vue
<script setup lang="ts">
import {
  AccordionRoot,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "miniml-ui";
</script>

<template>
  <AccordionRoot>
    <AccordionItem value="shipping">
      <AccordionTrigger>Shipping</AccordionTrigger>
      <AccordionContent>Orders ship within two working days.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="returns">
      <AccordionTrigger>Returns</AccordionTrigger>
      <AccordionContent>Return anything within 30 days.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="warranty">
      <AccordionTrigger>Warranty</AccordionTrigger>
      <AccordionContent>Two years on every product.</AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>
```

`Accordion` is built from parts that share state through `AccordionRoot`. It follows the WAI-ARIA accordion pattern: each `AccordionTrigger` is a button inside a heading (`h3` by default, set with `headingLevel`), and each panel is a `role="region"` named by its button. Opening an item closes the open one; add `multiple` to let several stay open. `v-model` is optional and holds the values of the open items as an array. Closed panels stay mounted but hidden.

### Checkbox

```vue
<script setup lang="ts">
import { ref } from "vue";
import { Checkbox, CheckboxGroup } from "miniml-ui";

const newsletter = ref(false);
const notify = ref<string[]>(["email"]);
</script>

<template>
  <Checkbox v-model="newsletter">Send me the newsletter.</Checkbox>

  <CheckboxGroup
    v-model="notify"
    legend="Notifications"
    name="notify"
    :all-values="['email', 'sms', 'push']"
  >
    <Checkbox parent>All notifications</Checkbox>
    <Checkbox value="email">Email</Checkbox>
    <Checkbox value="sms">SMS</Checkbox>
    <Checkbox value="push">Push</Checkbox>
  </CheckboxGroup>
</template>
```

`Checkbox` is a native `<input type="checkbox">` inside a `<label>` with its text, so Tab and Space work as in any form. On its own, `v-model` is an optional boolean. `CheckboxGroup` renders a `<fieldset>` with its `legend`; its optional `v-model` holds the values of the checked checkboxes as an array, and its `name` goes to every checkbox in it. A `Checkbox` with `parent` is checked, unchecked or mixed from the group's `allValues`, checks or unchecks the enabled ones, and submits no value. `disabled` works on a checkbox or on the whole group.

### Switch

```vue
<script setup lang="ts">
import { ref } from "vue";
import { Switch } from "miniml-ui";

const wifi = ref(true);
</script>

<template>
  <Switch v-model="wifi" name="wifi">Wi-Fi</Switch>
</template>
```

`Switch` is a native `<input type="checkbox">` with `role="switch"` inside a `<label>` with its text, so screen readers announce it as on or off, and Tab and Space work as in any form. `v-model` is an optional boolean. With a `name`, a switch that is on submits its `value`, or `on` without one. There is no group component: put related switches in a `<fieldset>` with a `<legend>`.

### Radio Group

```vue
<script setup lang="ts">
import { ref } from "vue";
import { Radio, RadioGroup } from "miniml-ui";

const delivery = ref<string>();
</script>

<template>
  <RadioGroup v-model="delivery" legend="Delivery" name="delivery">
    <Radio value="standard">Standard</Radio>
    <Radio value="express">Express</Radio>
    <Radio value="pickup">Pick up in store</Radio>
  </RadioGroup>
</template>
```

`RadioGroup` renders a `<fieldset>` with `role="radiogroup"` and its `legend`. Each `Radio` is a native `<input type="radio">` inside a `<label>` with its text, so Tab, the arrow keys and Space work as in any form. `v-model` is optional and holds the `value` of the chosen radio, or `undefined` while nothing is chosen. A form submits the chosen `value` under the group's `name`; add `required` to make the browser ask for a choice. `disabled` works on a radio or on the whole group.

### Select

```vue
<script setup lang="ts">
import { ref } from "vue";
import { FieldLabel, FieldRoot, Select, SelectOption } from "miniml-ui";

const country = ref<string>();
</script>

<template>
  <FieldRoot>
    <FieldLabel>Country</FieldLabel>
    <Select v-model="country" name="country" placeholder="Choose a country">
      <SelectOption value="br">
        <img src="/flags/br.svg" alt="" width="24" height="16" /> Brazil
      </SelectOption>
      <SelectOption value="se">
        <img src="/flags/se.svg" alt="" width="24" height="16" /> Sweden
      </SelectOption>
    </Select>
  </FieldRoot>
</template>
```

`Select` is a native `<select>` and `SelectOption` a native `<option>`, so the keyboard, forms and `required` work as the browser does them. An option holds text, with an image or SVG beside it if you like. Browsers that support `appearance: base-select` (Chrome and Edge 135, Safari 27) show the styled list with the images; others, such as Firefox, show their own list with the text only. `v-model` is optional and holds the `value` of the chosen option, or `undefined` while nothing is chosen and the `placeholder` shows. Inside a `FieldRoot`, it gets the field's label, description and error message.

### Field

```vue
<script setup lang="ts">
import { ref } from "vue";
import {
  FieldRoot,
  FieldLabel,
  FieldControl,
  FieldDescription,
  FieldError,
} from "miniml-ui";

const email = ref("");
</script>

<template>
  <FieldRoot>
    <FieldLabel>Email</FieldLabel>
    <FieldControl v-model="email" name="email" type="email" required />
    <FieldDescription>We only use it to send your receipt.</FieldDescription>
    <FieldError />
  </FieldRoot>
</template>
```

`Field` is built from parts that share state through `FieldRoot`, which connects the label, description and error message to the control. `FieldControl` is a native `<input>`, or a `<textarea>` with `as="textarea"`, and attributes such as `type`, `name` and `required` go to it. `v-model` is an optional string. The browser's own checks run on submit: `FieldError` shows the browser's message in place of its bubble, and the first invalid field gets focus. To show your own message, such as one from a server, pass `error` to `FieldRoot`.

## Getting started

Requires Node 22+ and pnpm.

```sh
pnpm install
pnpm dev
```

The playground runs at [http://localhost:3000](http://localhost:3000). It shows one component at a time: pick one in the navigation, or open it directly by its hash, for example [http://localhost:3000/#dialog](http://localhost:3000/#dialog). Each demo lives in its own file in `apps/playground/src/demos/`.

The docs site runs at [http://localhost:3001](http://localhost:3001): one page per component family, with live examples and API tables generated from the components' JSDoc.

## Repo structure

| Path                         | Package                     | Purpose                                      |
| ---------------------------- | --------------------------- | -------------------------------------------- |
| `packages/ui`                | `miniml-ui`                 | The component library: components and tokens |
| `apps/playground`            | `playground`                | Vite + Vue app for trying components locally |
| `apps/docs`                  | `docs`                      | VitePress docs site, API tables from JSDoc   |
| `packages/eslint-config`     | `@miniml/eslint-config`     | Shared ESLint config (Vue + Prettier)        |
| `packages/typescript-config` | `@miniml/typescript-config` | Shared `tsconfig.json` bases                 |

The monorepo is managed with [Turborepo](https://turborepo.dev/) and pnpm workspaces.

## Scripts

Run from the repo root:

| Command            | What it does                                  |
| ------------------ | --------------------------------------------- |
| `pnpm dev`         | Starts the playground and the docs site       |
| `pnpm lint`        | Lints all packages                            |
| `pnpm check-types` | Type-checks all packages with `vue-tsc`       |
| `pnpm format`      | Formats `.ts`, `.tsx`, `.vue` and `.md` files |

To run a task for one package, use a filter, for example `pnpm exec turbo dev --filter=playground`.

## Documenting components

The docs site reads each component's JSDoc with [vue-component-meta](https://github.com/vuejs/language-tools/tree/master/packages/component-meta), so the comments in the code are the API reference. Write them in these forms; other forms are not picked up:

| What                  | Where the JSDoc goes                                                                     |
| --------------------- | ---------------------------------------------------------------------------------------- |
| Component description | Above `export default {}` in a plain `<script lang="ts">` block next to `<script setup>` |
| Props                 | On each member of the props interface; set defaults in the `defineProps` destructure     |
| `v-model`             | Above `defineModel`                                                                      |
| Slots                 | On each slot in `defineSlots`                                                            |
| Events                | Not extracted: describe them by hand on the docs page                                    |

Defaults come from the code, so there is no need for `@default` tags.

To add a component to the docs, list it in `apps/docs/components/meta.data.ts`, give its family a page in `apps/docs/components/` with `<PropsTable component="Name" />` for the API tables, and add the page to the sidebar in `apps/docs/.vitepress/config.ts`. Put live demos inside a `vp-raw` wrapper so VitePress's own styles don't reach them.

Write each demo once, as its own file in `apps/docs/components/demos/<component>/`. The page imports the file to show the demo, and prints the same file as code with VitePress's [code snippet import](https://vitepress.dev/guide/markdown#import-code-snippets) (`<<<`), so the code always matches the demo:

```md
<script setup lang="ts">
import ButtonSizes from "./demos/button/ButtonSizes.vue";
</script>

## Sizes

<div :class="$style.demo" class="vp-raw">
  <ButtonSizes />
</div>

<<< ./demos/button/ButtonSizes.vue
```

Write a demo file the way an app would, because readers copy it: use the `--mm-` tokens rather than VitePress's `--vp-` variables. Anything only the docs page needs, such as stopping the Navbar demo links from leaving the page, goes on the page's wrapper, not in the demo file. `pnpm check-types` checks the demo files along with the rest of the docs.

## Roadmap

- More components, built to the same standard as `Button`
- [Floating UI](https://floating-ui.com/) for popup positioning in Menu and Tooltip, the one planned dependency
