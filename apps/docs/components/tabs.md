<script setup lang="ts">
import { ref } from "vue";
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from "miniml-ui";
import { data } from "./meta.data";

const account = ref("profile");
const project = ref("overview");
const preferences = ref("general");
</script>

# Tabs

A set of panels, one shown at a time, built from parts that share state through `TabsRoot`. Arrow keys move between the tabs, following the [WAI-ARIA tabs pattern](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/).

## Example

<div :class="$style.demo" class="vp-raw">
  <TabsRoot v-model="account">
    <TabsList aria-label="Account settings">
      <TabsTrigger value="profile">Profile</TabsTrigger>
      <TabsTrigger value="password">Password</TabsTrigger>
      <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
      <TabsTrigger value="notifications">Notifications</TabsTrigger>
    </TabsList>
    <TabsContent value="profile">Your name and photo.</TabsContent>
    <TabsContent value="password">Change your password.</TabsContent>
    <TabsContent value="billing">Billing details.</TabsContent>
    <TabsContent value="notifications">Choose what you hear about.</TabsContent>
  </TabsRoot>
</div>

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
      <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
      <TabsTrigger value="notifications">Notifications</TabsTrigger>
    </TabsList>
    <TabsContent value="profile">Your name and photo.</TabsContent>
    <TabsContent value="password">Change your password.</TabsContent>
    <TabsContent value="billing">Billing details.</TabsContent>
    <TabsContent value="notifications">Choose what you hear about.</TabsContent>
  </TabsRoot>
</template>
```

`v-model` holds the `value` of the selected tab. Start it at the value of a tab that is not disabled: the selected tab is the one keyboard users reach the list through.

## Manual activation

By default a tab is selected as soon as it gets focus. With `activation="manual"`, arrow keys only move focus and Enter or Space selects. Use it when showing a panel is slow, for example when it loads data, so moving across the tabs doesn't load every panel on the way.

<div :class="$style.demo" class="vp-raw">
  <TabsRoot v-model="project" activation="manual">
    <TabsList aria-label="Project">
      <TabsTrigger value="overview">Overview</TabsTrigger>
      <TabsTrigger value="activity">Activity</TabsTrigger>
      <TabsTrigger value="settings">Settings</TabsTrigger>
    </TabsList>
    <TabsContent value="overview">Project overview.</TabsContent>
    <TabsContent value="activity">Recent activity.</TabsContent>
    <TabsContent value="settings">Project settings.</TabsContent>
  </TabsRoot>
</div>

```vue
<TabsRoot v-model="tab" activation="manual">
  <!-- same parts as above -->
</TabsRoot>
```

## Vertical

With `orientation="vertical"`, Up and Down move between the tabs, and the list stacks. `TabsRoot` renders no element, so place the list and the panels side by side in your own layout.

<div :class="$style.demo" class="vp-raw">
  <TabsRoot v-model="preferences" orientation="vertical">
    <div :class="$style.vertical">
      <TabsList aria-label="Preferences">
        <TabsTrigger value="general">General</TabsTrigger>
        <TabsTrigger value="appearance">Appearance</TabsTrigger>
        <TabsTrigger value="shortcuts">Shortcuts</TabsTrigger>
      </TabsList>
      <TabsContent value="general">General preferences.</TabsContent>
      <TabsContent value="appearance">Theme and density.</TabsContent>
      <TabsContent value="shortcuts">Keyboard shortcuts.</TabsContent>
    </div>
  </TabsRoot>
</div>

```vue
<TabsRoot v-model="tab" orientation="vertical">
  <div style="display: flex; gap: 1rem">
    <TabsList aria-label="Preferences">
      <TabsTrigger value="general">General</TabsTrigger>
      <TabsTrigger value="appearance">Appearance</TabsTrigger>
      <TabsTrigger value="shortcuts">Shortcuts</TabsTrigger>
    </TabsList>
    <TabsContent value="general">General preferences.</TabsContent>
    <TabsContent value="appearance">Theme and density.</TabsContent>
    <TabsContent value="shortcuts">Keyboard shortcuts.</TabsContent>
  </div>
</TabsRoot>
```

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

.vertical {
  display: flex;
  gap: 1rem;
}

.vertical > [role="tabpanel"] {
  padding-top: 0;
}
</style>
