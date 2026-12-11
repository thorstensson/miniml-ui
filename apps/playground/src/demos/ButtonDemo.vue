<script setup lang="ts">
import { ref } from "vue";
import { Button, type ButtonProps } from "miniml-ui";

const variants: NonNullable<ButtonProps["variant"]>[] = [
  "primary",
  "secondary",
  "ghost",
  "danger",
];
const sizes: NonNullable<ButtonProps["size"]>[] = ["sm", "md", "lg"];

const saving = ref(false);

function save() {
  saving.value = true;
  setTimeout(() => (saving.value = false), 2000);
}

const clicks = ref(0);
</script>

<template>
  <section class="demo-section">
    <h2 class="demo-heading">Variants</h2>
    <div class="demo-row">
      <Button v-for="v in variants" :key="v" :variant="v" @click="clicks++">
        {{ v }}
      </Button>
    </div>
    <p class="demo-note">Clicks: {{ clicks }}</p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Sizes</h2>
    <div v-for="v in variants" :key="v" class="demo-row">
      <Button v-for="s in sizes" :key="s" :variant="v" :size="s">
        {{ v }} {{ s }}
      </Button>
    </div>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Loading</h2>
    <div class="demo-row">
      <Button
        variant="primary"
        :loading="saving"
        loading-label="Saving changes"
        @click="save"
      >
        Save changes
      </Button>
      <Button loading>Always loading</Button>
      <Button variant="danger" loading>Deleting</Button>
    </div>
    <p class="demo-note">
      Click "Save changes": it keeps focus and ignores clicks for 2 seconds.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Disabled</h2>
    <div class="demo-row">
      <Button v-for="v in variants" :key="v" :variant="v" disabled>
        {{ v }}
      </Button>
    </div>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">As a link</h2>
    <div class="demo-row">
      <Button as="a" href="https://www.nordtheme.com/" target="_blank">
        Nord docs
      </Button>
      <Button as="a" href="https://www.nordtheme.com/" disabled>
        Disabled link
      </Button>
    </div>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Narrow width</h2>
    <div class="narrow">
      <Button variant="primary">A long label that has to wrap onto lines</Button>
    </div>
  </section>
</template>

<style scoped>
.narrow {
  width: 10rem;
  padding: var(--mm-space-3);
  border: var(--mm-border-width) dashed var(--mm-border);
  border-radius: var(--mm-radius-md);
}
</style>
