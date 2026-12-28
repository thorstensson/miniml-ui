<script setup lang="ts">
import { ref } from "vue";
import {
  Button,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldRoot,
  Select,
  SelectOption,
} from "miniml-ui";
// Stands in for a flag
import flag from "../assets/miniml-ui.svg";

const country = ref<string>();

const submitted = ref("");
const submittedField = ref("");

function readForm(event: Event) {
  const pairs: string[] = [];
  new FormData(event.target as HTMLFormElement).forEach((value, key) => {
    pairs.push(`${key}=${String(value)}`);
  });
  return pairs.join("&") || "(nothing)";
}
</script>

<template>
  <section class="demo-section">
    <h2 class="demo-heading">With a flag</h2>
    <div class="form">
      <FieldRoot>
        <FieldLabel>Country</FieldLabel>
        <Select v-model="country" placeholder="Choose a country">
          <SelectOption value="br">
            <img :src="flag" alt="" class="flag" /> Brazil
          </SelectOption>
          <SelectOption value="jp">
            <img :src="flag" alt="" class="flag" /> Japan
          </SelectOption>
          <SelectOption value="se">
            <img :src="flag" alt="" class="flag" /> Sweden
          </SelectOption>
        </Select>
      </FieldRoot>
      <div class="demo-row">
        <Button size="sm" variant="secondary" @click="country = 'se'">
          Set to Sweden
        </Button>
        <Button size="sm" variant="secondary" @click="country = undefined">
          Clear
        </Button>
      </div>
    </div>
    <p class="demo-note">v-model: {{ country ?? "nothing chosen" }}</p>
    <p class="demo-note">
      The logo stands in for a flag. Browsers that can't style a select's list,
      such as Firefox, show only the country's name.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Required, in a form</h2>
    <form class="form" @submit.prevent="submitted = readForm($event)">
      <Select
        name="size"
        placeholder="Choose a size"
        aria-label="Size"
        required
      >
        <SelectOption value="small">Small</SelectOption>
        <SelectOption value="medium">Medium</SelectOption>
        <SelectOption value="large">Large</SelectOption>
      </Select>
      <div>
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
    <h2 class="demo-heading">In a Field, next to a text input</h2>
    <form class="form" @submit.prevent="submittedField = readForm($event)">
      <FieldRoot>
        <FieldLabel>Delivery</FieldLabel>
        <Select name="delivery" placeholder="Choose a delivery" required>
          <SelectOption value="standard">Standard</SelectOption>
          <SelectOption value="express">Express</SelectOption>
        </Select>
        <FieldDescription>Express costs extra.</FieldDescription>
        <FieldError />
      </FieldRoot>
      <FieldRoot>
        <FieldLabel>Full name</FieldLabel>
        <FieldControl name="name" autocomplete="name" required />
        <FieldError />
      </FieldRoot>
      <div>
        <Button type="submit" size="sm">Submit</Button>
      </div>
    </form>
    <p class="demo-note">Submitted: {{ submittedField || "not yet" }}</p>
    <p class="demo-note">
      Submit empty: both show the message under them, and Delivery gets focus.
      Choose a delivery: its message goes away.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Groups, and one disabled option</h2>
    <div class="form">
      <Select placeholder="Choose a city" aria-label="City">
        <optgroup label="Sweden">
          <SelectOption value="stockholm">Stockholm</SelectOption>
          <SelectOption value="malmo" disabled>Malmö</SelectOption>
        </optgroup>
        <optgroup label="Japan">
          <SelectOption value="tokyo">Tokyo</SelectOption>
          <SelectOption value="osaka">Osaka</SelectOption>
        </optgroup>
      </Select>
    </div>
    <p class="demo-note">Malmö can't be chosen.</p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Disabled</h2>
    <div class="form">
      <Select model-value="free" aria-label="Plan" disabled>
        <SelectOption value="free">Free</SelectOption>
        <SelectOption value="pro">Pro</SelectOption>
      </Select>
    </div>
    <p class="demo-note">It can't be opened, and Tab skips it.</p>
  </section>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-4);
  max-width: 24rem;
}

.flag {
  display: block;
  width: auto;
  height: 0.75rem;
}
</style>
