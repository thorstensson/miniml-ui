<script setup lang="ts">
import { ref } from "vue";
import {
  Button,
  FieldRoot,
  FieldLabel,
  FieldControl,
  FieldDescription,
  FieldError,
} from "miniml-ui";

const submitted = ref("");

// Runs only when every field is valid
function onSubmit(event: Event) {
  const form = event.target as HTMLFormElement;
  const pairs: string[] = [];
  new FormData(form).forEach((value, key) => {
    pairs.push(`${key}=${String(value)}`);
  });
  submitted.value = pairs.join("&");
}
</script>

<template>
  <form class="form" @submit.prevent="onSubmit">
    <FieldRoot>
      <FieldLabel>Email</FieldLabel>
      <FieldControl name="email" type="email" autocomplete="email" required />
      <FieldDescription>We only use it to send your receipt.</FieldDescription>
      <FieldError />
    </FieldRoot>
    <FieldRoot>
      <FieldLabel>Order number</FieldLabel>
      <FieldControl
        name="order"
        inputmode="numeric"
        pattern="[0-9]{6}"
        required
      />
      <FieldDescription>Six digits, from your confirmation.</FieldDescription>
      <FieldError />
    </FieldRoot>
    <div>
      <Button type="submit" size="sm">Submit</Button>
    </div>
  </form>
  <p class="state">Submitted: {{ submitted || "not yet" }}</p>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-4);
  max-width: 24rem;
}

.state {
  margin: var(--mm-space-3) 0 0;
  color: var(--mm-text-muted);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-sm);
}
</style>
