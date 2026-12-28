<script setup lang="ts">
import { ref } from "vue";
import { Radio, RadioGroup } from "miniml-ui";

const delivery = ref<string>();
</script>

<template>
  <RadioGroup v-model="delivery" legend="Delivery">
    <Radio value="standard">Standard</Radio>
    <Radio value="express">Express</Radio>
    <Radio value="pickup">Pick up in store</Radio>
  </RadioGroup>
  <p class="state">delivery: {{ delivery ?? "nothing chosen" }}</p>
</template>

<style scoped>
.state {
  margin: var(--mm-space-3) 0 0;
  color: var(--mm-text-muted);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-sm);
}
</style>
