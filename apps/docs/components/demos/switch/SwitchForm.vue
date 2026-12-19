<script setup lang="ts">
import { ref } from "vue";
import { Button, Switch } from "miniml-ui";

const submitted = ref("");

function onSubmit(event: Event) {
  const form = event.target as HTMLFormElement;
  const pairs: string[] = [];
  new FormData(form).forEach((value, key) => {
    pairs.push(`${key}=${String(value)}`);
  });
  submitted.value = pairs.join("&") || "(nothing)";
}
</script>

<template>
  <form @submit.prevent="onSubmit">
    <fieldset class="group">
      <legend>Accessibility preferences</legend>
      <div class="stack">
        <Switch name="reduced-motion">Reduced motion</Switch>
        <Switch name="captions" value="yes" :model-value="true">
          Show captions
        </Switch>
      </div>
    </fieldset>
    <div class="actions">
      <Button type="submit" size="sm">Submit</Button>
    </div>
  </form>
  <p class="state">Submitted: {{ submitted || "not yet" }}</p>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-2);
}

.group {
  margin: 0;
  padding: var(--mm-space-3) var(--mm-space-4);
  border: var(--mm-border-width) solid var(--mm-border);
  border-radius: var(--mm-radius-md);
}

.group legend {
  padding: 0 var(--mm-space-1);
  color: var(--mm-text);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-md);
}

.actions {
  margin-top: var(--mm-space-3);
}

.state {
  margin: var(--mm-space-3) 0 0;
  color: var(--mm-text-muted);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-sm);
}
</style>
