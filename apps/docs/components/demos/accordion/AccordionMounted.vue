<script setup lang="ts">
import {
  AccordionRoot,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "miniml-ui";
</script>

<template>
  <AccordionRoot>
    <AccordionItem value="account">
      <AccordionTrigger>Account</AccordionTrigger>
      <AccordionContent>
        <!-- No v-model: the typed text lives only in the input itself -->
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
  </AccordionRoot>
</template>

<style scoped>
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
