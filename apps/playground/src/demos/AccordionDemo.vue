<script setup lang="ts">
import { ref } from "vue";
import {
  AccordionRoot,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Button,
} from "miniml-ui";

const open = ref<string[]>(["shipping"]);

const all = ["shipping", "returns", "warranty"];
</script>

<template>
  <section class="demo-section">
    <h2 class="demo-heading">Single, without v-model</h2>
    <AccordionRoot>
      <AccordionItem value="account">
        <AccordionTrigger>Account</AccordionTrigger>
        <AccordionContent>
          <label class="field">
            Name
            <input type="text" />
          </label>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="privacy">
        <AccordionTrigger>Privacy</AccordionTrigger>
        <AccordionContent>Choose who can see your profile.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="notifications">
        <AccordionTrigger>Notifications</AccordionTrigger>
        <AccordionContent>Choose what you hear about.</AccordionContent>
      </AccordionItem>
    </AccordionRoot>
    <p class="demo-note">
      No v-model: the accordion keeps the state itself. Opening an item closes
      the open one, and the open one closes when clicked again. Type a name,
      close Account and open it again: the panel stays mounted.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Multiple, with v-model</h2>
    <AccordionRoot v-model="open" multiple>
      <AccordionItem value="shipping">
        <AccordionTrigger>Shipping</AccordionTrigger>
        <AccordionContent>Orders ship within two working days.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="returns">
        <AccordionTrigger>Returns</AccordionTrigger>
        <AccordionContent>Return anything within 30 days.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="warranty">
        <AccordionTrigger>Warranty</AccordionTrigger>
        <AccordionContent>Two years on every product.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="gift" disabled>
        <AccordionTrigger>Gift wrapping</AccordionTrigger>
        <AccordionContent>Not available.</AccordionContent>
      </AccordionItem>
    </AccordionRoot>
    <div class="actions">
      <Button size="sm" @click="open = [...all]">Open all</Button>
      <Button size="sm" variant="ghost" @click="open = []">Close all</Button>
    </div>
    <p class="demo-note">
      v-model: {{ open }} · Several items can be open at once. The buttons set
      v-model from outside. Gift wrapping is disabled, so Tab skips it.
    </p>
  </section>
</template>

<style scoped>
.actions {
  display: flex;
  gap: var(--mm-space-2);
  margin-top: var(--mm-space-3);
}

.field {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-1);
  font-size: var(--mm-font-size-sm);
  color: var(--mm-text-muted);
}

.field input {
  max-width: 16rem;
  padding: var(--mm-space-2);
  border: var(--mm-border-width) solid var(--mm-border);
  border-radius: var(--mm-radius-sm);
  background: var(--mm-bg);
  color: var(--mm-text);
  font: inherit;
  font-size: var(--mm-font-size-md);
}
</style>
