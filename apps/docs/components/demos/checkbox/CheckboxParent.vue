<script setup lang="ts">
import { ref } from "vue";
import { Button, Checkbox, CheckboxGroup } from "miniml-ui";

const notify = ref<string[]>(["email", "security"]);
const all = ["email", "sms", "push", "security"];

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
    <CheckboxGroup
      v-model="notify"
      legend="Notifications"
      name="notify"
      :all-values="all"
    >
      <Checkbox parent>All notifications</Checkbox>
      <div class="children">
        <Checkbox value="email">Email</Checkbox>
        <Checkbox value="sms">SMS</Checkbox>
        <Checkbox value="push">Push</Checkbox>
        <Checkbox value="security" disabled>
          Security alerts (always on)
        </Checkbox>
      </div>
    </CheckboxGroup>
    <div class="actions">
      <Button type="submit" size="sm">Submit</Button>
    </div>
  </form>
  <p class="state">notify: {{ notify }}</p>
  <p class="state">Submitted: {{ submitted || "not yet" }}</p>
</template>

<style scoped>
/* The parent's checkboxes, indented under it */
.children {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-2);
  padding-left: var(--mm-space-5);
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
