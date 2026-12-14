<script setup lang="ts">
import { ref } from "vue";
import {
  NavbarRoot,
  NavbarBrand,
  NavbarToggle,
  NavbarList,
  NavbarLink,
} from "miniml-ui";
import logo from "../assets/miniml-ui.svg";

// The playground picks its demo from the URL hash, so the links here
// don't navigate: a click only marks the link as the current page
const pages = ["Home", "Components", "Guides", "About"];
const current = ref("Home");
const currentOpen = ref("Home");
const currentSm = ref("Home");
const currentLg = ref("Home");

const open = ref(false);
</script>

<template>
  <section class="demo-section">
    <h2 class="demo-heading">Basic, without v-model</h2>
    <NavbarRoot aria-label="Main">
      <NavbarBrand>
        <a href="#navbar" @click.prevent>
          <img :src="logo" alt="miniml-ui home" width="32" height="32" />
        </a>
      </NavbarBrand>
      <NavbarToggle />
      <NavbarList>
        <NavbarLink
          v-for="page in pages"
          :key="page"
          href="#navbar"
          :aria-current="page === current ? 'page' : undefined"
          @click.prevent="current = page"
        >
          {{ page }}
        </NavbarLink>
      </NavbarList>
    </NavbarRoot>
    <p class="demo-note">
      current: {{ current }} · The navbar keeps its own open state. Make the
      window narrower than 64rem (1024px) to get the menu button and open it,
      then try Escape, a link, Tab out of the bar and a click outside. Each one
      closes it.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">With v-model:open</h2>
    <NavbarRoot v-model:open="open" aria-label="Controlled">
      <NavbarBrand>
        <a href="#navbar" @click.prevent>
          <img :src="logo" alt="miniml-ui home" width="32" height="32" />
        </a>
      </NavbarBrand>
      <NavbarToggle label="Site menu" />
      <NavbarList>
        <NavbarLink
          v-for="page in pages"
          :key="page"
          href="#navbar"
          :aria-current="page === currentOpen ? 'page' : undefined"
          @click.prevent="currentOpen = page"
        >
          {{ page }}
        </NavbarLink>
      </NavbarList>
    </NavbarRoot>
    <!-- Your own code reading the state: the content dims while the
         panel is open -->
    <div class="page-content" :class="{ 'page-content--dimmed': open }">
      Page content below the navbar.
    </div>
    <p class="demo-note">
      open: {{ open }} · Make the window narrower than 64rem (1024px) to get the
      menu button. While the panel is open, the page content above dims: your
      own code reading <code>v-model:open</code>.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Breakpoints</h2>
    <p class="demo-note">
      Resize the window: <code>sm</code> collapses below 40rem (640px),
      <code>lg</code> below 64rem (1024px).
    </p>
    <div class="example-box">
      <NavbarRoot breakpoint="sm" aria-label="Small breakpoint">
        <NavbarBrand>sm · 40rem</NavbarBrand>
        <NavbarToggle />
        <NavbarList>
          <NavbarLink
            v-for="page in pages"
            :key="page"
            href="#navbar"
            :aria-current="page === currentSm ? 'page' : undefined"
            @click.prevent="currentSm = page"
          >
            {{ page }}
          </NavbarLink>
        </NavbarList>
      </NavbarRoot>
    </div>
    <div class="example-box">
      <NavbarRoot breakpoint="lg" aria-label="Large breakpoint">
        <NavbarBrand>lg · 64rem</NavbarBrand>
        <NavbarToggle />
        <NavbarList>
          <NavbarLink
            v-for="page in pages"
            :key="page"
            href="#navbar"
            :aria-current="page === currentLg ? 'page' : undefined"
            @click.prevent="currentLg = page"
          >
            {{ page }}
          </NavbarLink>
        </NavbarList>
      </NavbarRoot>
    </div>
  </section>
</template>

<style scoped>
.page-content {
  padding: var(--mm-space-5) var(--mm-space-4);
  color: var(--mm-text);
  transition: opacity var(--mm-duration-base) var(--mm-ease-out);
}

.page-content--dimmed {
  opacity: 0.4;
}

/* A frame around each example. No overflow, so the navbar's open panel
   floats over the content below instead of adding scrollbars */
.example-box {
  margin-bottom: var(--mm-space-3);
  padding: var(--mm-space-2);
  border: var(--mm-border-width) dashed var(--mm-border);
  border-radius: var(--mm-radius-sm);
}
</style>
