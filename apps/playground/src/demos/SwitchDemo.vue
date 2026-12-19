<script setup lang="ts">
import { ref } from "vue";
import { Button, Switch } from "miniml-ui";

const wifi = ref(true);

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
  <section class="demo-section">
    <h2 class="demo-heading">On its own</h2>
    <div class="stack">
      <Switch>Airplane mode</Switch>
      <Switch v-model="wifi">Wi-Fi</Switch>
    </div>
    <p class="demo-note">
      The first has no v-model and keeps its own state. The second has
      v-model: {{ wifi }}. Click the text or the switch; Tab and Space work
      too.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Disabled</h2>
    <div class="stack">
      <Switch disabled>Off and disabled</Switch>
      <Switch :model-value="true" disabled>On and disabled</Switch>
    </div>
    <p class="demo-note">Neither can be changed, and Tab skips both.</p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Grouped in a form</h2>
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
    <p class="demo-note">Submitted: {{ submitted || "not yet" }}</p>
    <p class="demo-note">
      A plain fieldset and legend group the switches. Submit lists each switch
      that is on: Reduced motion has no value, so the browser sends "on";
      Show captions sends "yes". A switch that is off sends nothing.
    </p>
  </section>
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
  font-size: var(--mm-font-size-md);
}

.actions {
  margin-top: var(--mm-space-3);
}
</style>
