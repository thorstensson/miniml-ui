<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watchEffect } from "vue";
import { Button } from "miniml-ui";
import ButtonDemo from "./demos/ButtonDemo.vue";
import DialogDemo from "./demos/DialogDemo.vue";
import TabsDemo from "./demos/TabsDemo.vue";
import NavbarDemo from "./demos/NavbarDemo.vue";
import AccordionDemo from "./demos/AccordionDemo.vue";
import CheckboxDemo from "./demos/CheckboxDemo.vue";
import SwitchDemo from "./demos/SwitchDemo.vue";
import RadioDemo from "./demos/RadioDemo.vue";
import SelectDemo from "./demos/SelectDemo.vue";
import FieldDemo from "./demos/FieldDemo.vue";
import logo from "./assets/miniml-ui.svg";

type Theme = "system" | "light" | "dark";

const themes: Theme[] = ["system", "light", "dark"];
const theme = ref<Theme>("system");

watchEffect(() => {
  const root = document.documentElement;
  if (theme.value === "system") delete root.dataset.theme;
  else root.dataset.theme = theme.value;
});

// One demo per component. The URL hash picks which one is shown,
// e.g. http://localhost:3000/#dialog
const demos = {
  button: { label: "Button", component: ButtonDemo },
  dialog: { label: "Dialog", component: DialogDemo },
  tabs: { label: "Tabs", component: TabsDemo },
  navbar: { label: "Navbar", component: NavbarDemo },
  accordion: { label: "Accordion", component: AccordionDemo },
  checkbox: { label: "Checkbox", component: CheckboxDemo },
  switch: { label: "Switch", component: SwitchDemo },
  radio: { label: "Radio Group", component: RadioDemo },
  select: { label: "Select", component: SelectDemo },
  field: { label: "Field", component: FieldDemo },
};

type DemoName = keyof typeof demos;

const names = Object.keys(demos) as DemoName[];

function isDemo(name: string): name is DemoName {
  return name in demos;
}

function readHash(): DemoName {
  const name = location.hash.slice(1);
  return isDemo(name) ? name : "button";
}

const current = ref<DemoName>(readHash());

function onHashChange() {
  current.value = readHash();
}

// hashchange fires on link clicks and on back/forward
onMounted(() => window.addEventListener("hashchange", onHashChange));
onBeforeUnmount(() => window.removeEventListener("hashchange", onHashChange));
</script>

<template>
  <main class="playground">
    <header class="header">
      <div class="brand">
        <!-- Decorative: the heading next to it names the page -->
        <img :src="logo" alt="" class="logo" />
        <h1>miniml-ui playground</h1>
      </div>

      <div class="theme" role="group" aria-label="Theme">
        <Button
          v-for="t in themes"
          :key="t"
          size="sm"
          :variant="theme === t ? 'secondary' : 'ghost'"
          :aria-pressed="theme === t"
          @click="theme = t"
        >
          {{ t }}
        </Button>
      </div>
    </header>

    <nav class="nav" aria-label="Components">
      <a
        v-for="name in names"
        :key="name"
        :href="`#${name}`"
        :aria-current="name === current ? 'page' : undefined"
      >
        {{ demos[name].label }}
      </a>
    </nav>

    <component :is="demos[current].component" />
  </main>
</template>

<style scoped>
.playground {
  max-width: 56rem;
  margin: 0 auto;
  padding: var(--mm-space-5) var(--mm-space-4);
}

.header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--mm-space-3);
}

.brand {
  display: flex;
  align-items: center;
  gap: var(--mm-space-3);
}

.logo {
  display: block;
  height: 1rem;
  width: auto;
}

h1 {
  font-size: 1.25rem;
  margin: 0;
}

.theme {
  display: flex;
  gap: var(--mm-space-1);
}

.nav {
  display: flex;
  flex-wrap: wrap;
  gap: var(--mm-space-1);
  margin-top: var(--mm-space-4);
}

.nav a {
  padding: var(--mm-space-1) var(--mm-space-3);
  border-radius: var(--mm-radius-sm);
  color: var(--mm-text-muted);
  font-size: var(--mm-font-size-md);
  text-decoration: none;
}

.nav a:hover {
  color: var(--mm-text);
}

.nav a[aria-current="page"] {
  background-color: var(--mm-surface);
  color: var(--mm-text);
}

.nav a:focus-visible {
  outline: var(--mm-focus-ring-width) solid var(--mm-focus-ring);
  outline-offset: var(--mm-focus-ring-offset);
}
</style>

<!--
  Shared layout for the demos in ./demos. Class names only: a bare h2
  selector here would also hit DialogTitle, whose styles use :where()
  and so have zero specificity.
-->
<style>
.demo-section {
  border-top: var(--mm-border-width) solid var(--mm-border);
  margin-top: var(--mm-space-5);
}

.demo-heading {
  font-size: var(--mm-font-size-md);
  color: var(--mm-text-muted);
  font-weight: var(--mm-font-weight-medium);
  margin: var(--mm-space-5) 0 var(--mm-space-3);
}

.demo-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--mm-space-3);
  margin-bottom: var(--mm-space-3);
}

.demo-note {
  font-size: var(--mm-font-size-sm);
  color: var(--mm-text-muted);
}
</style>
