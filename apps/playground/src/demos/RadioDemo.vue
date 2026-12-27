<script setup lang="ts">
import { ref } from "vue";
import { Button, Radio, RadioGroup } from "miniml-ui";

const delivery = ref<string>();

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
    <RadioGroup v-model="delivery" legend="Delivery">
      <Radio value="standard">Standard</Radio>
      <Radio value="express">Express</Radio>
      <Radio value="pickup">Pick up in store</Radio>
    </RadioGroup>
    <p class="demo-note">v-model: {{ delivery ?? "nothing chosen" }}</p>
    <p class="demo-note">
      Tab moves into the group and out of it. The arrow keys move between the
      radios and choose them.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Required, in a form</h2>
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
    <p class="demo-note">Submitted: {{ submitted || "not yet" }}</p>
    <p class="demo-note">
      Submit with nothing chosen: the browser shows its own message and the form
      is not submitted.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">One disabled radio</h2>
    <RadioGroup legend="Size">
      <Radio value="small">Small</Radio>
      <Radio value="medium" disabled>Medium</Radio>
      <Radio value="large">Large</Radio>
    </RadioGroup>
    <p class="demo-note">
      Medium can't be chosen, and the arrow keys skip it.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Disabled group</h2>
    <RadioGroup model-value="free" legend="Plan" disabled>
      <Radio value="free">Free</Radio>
      <Radio value="pro">Pro</Radio>
    </RadioGroup>
    <p class="demo-note">Nothing can be changed, and Tab skips the group.</p>
  </section>
</template>

<style scoped>
.actions {
  margin-top: var(--mm-space-3);
}
</style>
