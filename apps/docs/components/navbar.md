<script setup lang="ts">
import { data } from "./meta.data";
import NavbarExample from "./demos/navbar/NavbarExample.vue";
import NavbarBreakpoint from "./demos/navbar/NavbarBreakpoint.vue";
import NavbarOpenState from "./demos/navbar/NavbarOpenState.vue";
import NavbarPanelAlign from "./demos/navbar/NavbarPanelAlign.vue";

// The demo links point at real paths, as on a real site. VitePress leaves
// links inside .vp-raw to the browser, so this stops a click from leaving
// the docs page. The navbar still closes its panel on a link click.
function stayOnPage(event: MouseEvent) {
  if (event.target instanceof Element && event.target.closest("a")) {
    event.preventDefault();
  }
}
</script>

# Navbar

A site navigation bar, built from parts that share state through `NavbarRoot`. The links sit in a row next to the brand, and collapse behind a menu button when the window gets narrow.

## Example

<div :class="$style.demo" class="vp-raw" @click="stayOnPage">
  <NavbarExample />
</div>

<<< ./demos/navbar/NavbarExample.vue

Make the window narrower than 64rem (1024px) to see the links collapse behind the menu button.

## Breakpoint

The links collapse when the window is narrower than the breakpoint, a [media query](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries) on the window's width. Choose it with `breakpoint`:

| `breakpoint` | Collapses below (rem) | Collapses below (px) |
| --- | --- | --- |
| `sm` | 40rem | 640px |
| `md` | 48rem | 768px |
| `lg` (default) | 64rem | 1024px |

Pixel values at the browser's default font size of 16px. In a media query, rem follows the browser's font setting, not your page's `html` font size.

Pick the preset at which your links no longer fit next to the brand. This navbar uses `sm`: it keeps the row until the window is narrower than 40rem (640px). Narrow the window to compare it with the example above, which collapses below 64rem (1024px).

<div :class="$style.demo" class="vp-raw" @click="stayOnPage">
  <NavbarBreakpoint />
</div>

<<< ./demos/navbar/NavbarBreakpoint.vue

## Open state

`v-model:open` is optional: without it, the navbar keeps the state itself. Bind it when your page needs the state, for example to dim the content while the panel is open, or to close the panel from your own code.

<div :class="$style.demo" class="vp-raw" @click="stayOnPage">
  <NavbarOpenState />
</div>

<<< ./demos/navbar/NavbarOpenState.vue

## Panel alignment

In the collapsed panel, the link text lines up under the menu button by default (`panelAlign="end"`). With `panelAlign="start"` it lines up under the brand. The row is not affected.

<div :class="$style.demo" class="vp-raw" @click="stayOnPage">
  <NavbarPanelAlign />
</div>

<<< ./demos/navbar/NavbarPanelAlign.vue

## Current page and router links

Mark the link to the current page with `aria-current="page"`: it gets an accent underline. `NavbarLink` renders an `a` by default. With `as` it renders another element or component, such as Vue Router's `RouterLink`, and attributes such as `href`, `to` and `aria-current` pass through to it. `RouterLink` sets `aria-current="page"` itself on the link to the exact active route.

```vue
<script setup lang="ts">
import { RouterLink } from "vue-router";
</script>

<template>
  <NavbarList>
    <NavbarLink :as="RouterLink" to="/">Home</NavbarLink>
    <NavbarLink :as="RouterLink" to="/about">About</NavbarLink>
  </NavbarList>
</template>
```

## Closing

The open panel closes when:

- a link in it is followed,
- Escape is pressed, which also moves focus back to the menu button,
- focus moves outside the navbar,
- a click lands outside the navbar.

If the window widens while the panel is open, the links show as a row. Narrowing it again shows the panel still open.

## Styling

The collapsed panel floats over the page, with a border and a shadow. To remove the shadow, set `--mm-shadow-overlay: none` on the navbar. For other changes, style `.mm-navbar__list` with your own CSS: the library's styles have zero specificity, so a single class wins.

```vue
<NavbarRoot style="--mm-shadow-overlay: none" aria-label="Main">
  <!-- parts as above -->
</NavbarRoot>
```

If the panel should sit above or below your own positioned content, change `--mm-z-navbar` (10 by default).

## Keyboard

| Key | Action |
| --- | --- |
| `Tab` | Moves through the brand link, the menu button and, while the panel is open, its links. Leaving the navbar closes the panel. |
| `Enter` / `Space` | On the menu button, opens or closes the panel. |
| `Escape` | Closes the open panel and moves focus back to the menu button. |

## Accessibility

- `NavbarRoot` renders a `<nav>` landmark. Name it with `aria-label` when the page has more than one `<nav>`.
- The menu button has `aria-expanded` and points at the list with `aria-controls`. Its name, "Menu" by default, is set with `label` and stays the same when the panel opens.
- The links are a plain list of links, not a `role="menubar"`: the menu button is a disclosure button, as in the [WAI-ARIA disclosure navigation example](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/). Tab moves between the links, and there are no arrow keys.
- The current page is marked with `aria-current="page"`.
- With reduced motion, the panel and the menu icon change without animation.

## API

### NavbarRoot

<p v-html="data.NavbarRoot.description" />

<PropsTable component="NavbarRoot" :level="4" />

#### Events

| Event | Payload | Description |
| --- | --- | --- |
| `update:open` | `boolean` | Emitted when the panel opens or closes, through the menu button, a link, Escape, focus leaving or a click outside. Used by `v-model:open`. |

### NavbarBrand

<p v-html="data.NavbarBrand.description" />

<PropsTable component="NavbarBrand" :level="4" />

### NavbarToggle

<p v-html="data.NavbarToggle.description" />

<PropsTable component="NavbarToggle" :level="4" />

### NavbarList

<p v-html="data.NavbarList.description" />

<PropsTable component="NavbarList" :level="4" />

### NavbarLink

<p v-html="data.NavbarLink.description" />

<PropsTable component="NavbarLink" :level="4" />

<style module>
/* A small page: the navbar at the top, content below it. No padding
   around the navbar, and no overflow, so the open panel floats over
   the content and the code below as it would on a real page. */
.demo {
  border: 1px solid var(--vp-c-divider);
}
</style>
