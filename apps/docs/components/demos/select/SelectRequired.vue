<script setup lang="ts">
import { ref } from "vue";
import {
  Button,
  FieldRoot,
  FieldLabel,
  FieldDescription,
  FieldError,
  Select,
  SelectOption,
} from "miniml-ui";

const submitted = ref("");

// Runs only when an option is chosen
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
      <FieldLabel>Delivery</FieldLabel>
      <Select name="delivery" placeholder="Choose a delivery" required>
        <SelectOption value="standard">Standard</SelectOption>
        <SelectOption value="express">Express</SelectOption>
        <SelectOption value="pickup">Pick up in store</SelectOption>
      </Select>
      <FieldDescription>Express costs extra.</FieldDescription>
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
