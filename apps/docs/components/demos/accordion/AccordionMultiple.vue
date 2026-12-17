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
  </AccordionRoot>
  <div class="actions">
    <Button size="sm" @click="open = [...all]">Open all</Button>
    <Button size="sm" variant="ghost" @click="open = []">Close all</Button>
  </div>
  <p class="state">open: {{ open }}</p>
</template>

<style scoped>
.actions {
  display: flex;
  gap: var(--mm-space-2);
  margin-top: var(--mm-space-3);
}

.state {
  margin: var(--mm-space-3) 0 0;
  color: var(--mm-text-muted);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-sm);
}
</style>
