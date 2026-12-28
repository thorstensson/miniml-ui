<script setup lang="ts">
import { ref } from "vue";
import { Button, Radio, RadioGroup } from "miniml-ui";

const submitted = ref("");

// Runs only when a radio is chosen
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
  <form @submit.prevent="onSubmit">
    <RadioGroup legend="Payment method" name="payment" required>
      <Radio value="card">Card</Radio>
      <Radio value="paypal">PayPal</Radio>
      <Radio value="transfer">Bank transfer</Radio>
    </RadioGroup>
    <div class="actions">
      <Button type="submit" size="sm">Submit</Button>
    </div>
  </form>
  <p class="state">Submitted: {{ submitted || "not yet" }}</p>
</template>

<style scoped>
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
