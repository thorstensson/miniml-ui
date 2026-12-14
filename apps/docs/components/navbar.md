<script setup lang="ts">
import { ref } from "vue";
import {
  NavbarRoot,
  NavbarBrand,
  NavbarToggle,
  NavbarList,
  NavbarLink,
} from "miniml-ui";
import { data } from "./meta.data";

// The links don't navigate here: a click only marks the link as the
// current page
const pages = ["Home", "Components", "Guides", "About"];
const current = ref("Home");
const currentOpen = ref("Home");
const currentStart = ref("Home");
const open = ref(false);
</script>

# Navbar

A site navigation bar, built from parts that share state through `NavbarRoot`. The links sit in a row next to the brand, and collapse behind a menu button when the window gets narrow.

## Example

<div :class="$style.demo" class="vp-raw">
  <NavbarRoot aria-label="Main">
    <NavbarBrand>
      <a href="#" :class="$style.brand" @click.prevent>miniml-ui</a>
    </NavbarBrand>
    <NavbarToggle />
    <NavbarList>
      <NavbarLink
        v-for="page in pages"
        :key="page"
        href="#"
        :aria-current="page === current ? 'page' : undefined"
        @click.prevent="current = page"
      >
        {{ page }}
      </NavbarLink>
    </NavbarList>
  </NavbarRoot>
  <p :class="$style.content">Page content below the navbar.</p>
</div>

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
      <NavbarLink href="/guides">Guides</NavbarLink>
      <NavbarLink href="/about">About</NavbarLink>
    </NavbarList>
  </NavbarRoot>
</template>
```

Make the window narrower than 64rem (1024px) to see the links collapse behind the menu button.

## Breakpoint

The links collapse when the window is narrower than the breakpoint, a [media query](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries) on the window's width. Choose it with `breakpoint`:

| `breakpoint` | Collapses below (rem) | Collapses below (px) |
| --- | --- | --- |
| `sm` | 40rem | 640px |
| `md` | 48rem | 768px |
| `lg` (default) | 64rem | 1024px |

Pixel values at the browser's default font size of 16px. In a media query, rem follows the browser's font setting, not your page's `html` font size.

Pick the preset at which your links no longer fit next to the brand:

```vue
<NavbarRoot breakpoint="md" aria-label="Main">
  <!-- parts as above -->
</NavbarRoot>
```

## Open state

`v-model:open` is optional: without it, the navbar keeps the state itself. Bind it when your page needs the state, for example to dim the content while the panel is open, or to close the panel from your own code.

<div :class="$style.demo" class="vp-raw">
  <NavbarRoot v-model:open="open" aria-label="With open state">
    <NavbarBrand>
      <a href="#" :class="$style.brand" @click.prevent>miniml-ui</a>
    </NavbarBrand>
    <NavbarToggle />
    <NavbarList>
      <NavbarLink
        v-for="page in pages"
        :key="page"
        href="#"
        :aria-current="page === currentOpen ? 'page' : undefined"
        @click.prevent="currentOpen = page"
      >
        {{ page }}
      </NavbarLink>
    </NavbarList>
  </NavbarRoot>
  <p :class="[$style.content, open && $style.dimmed]">
    open: {{ open }}. This content dims while the panel is open.
  </p>
</div>

```vue
<script setup lang="ts">
import { ref } from "vue";

const open = ref(false);
</script>

<template>
  <NavbarRoot v-model:open="open" aria-label="Main">
    <!-- parts as above -->
  </NavbarRoot>
  <main :class="{ dimmed: open }">...</main>
</template>
```

## Panel alignment

In the collapsed panel, the link text lines up under the menu button by default (`panelAlign="end"`). With `panelAlign="start"` it lines up under the brand. The row is not affected.

<div :class="$style.demo" class="vp-raw">
  <NavbarRoot panel-align="start" aria-label="Panel aligned to start">
    <NavbarBrand>
      <a href="#" :class="$style.brand" @click.prevent>miniml-ui</a>
    </NavbarBrand>
    <NavbarToggle />
    <NavbarList>
      <NavbarLink
        v-for="page in pages"
        :key="page"
        href="#"
        :aria-current="page === currentStart ? 'page' : undefined"
        @click.prevent="currentStart = page"
      >
        {{ page }}
      </NavbarLink>
    </NavbarList>
  </NavbarRoot>
  <p :class="$style.content">Page content below the navbar.</p>
</div>

```vue
<NavbarRoot panel-align="start" aria-label="Main">
  <!-- parts as above -->
</NavbarRoot>
```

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

.brand {
  color: inherit;
  font-weight: 600;
  text-decoration: none;
}

.content {
  margin: 0;
  padding: 1.5rem 1rem;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  transition: opacity 160ms;
}

.dimmed {
  opacity: 0.4;
}
</style>
