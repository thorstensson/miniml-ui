<script setup lang="ts">
import { ref } from "vue";
import { Checkbox } from "miniml-ui";

const newsletter = ref(false);
</script>

<template>
  <div class="stack">
    <Checkbox>Accept terms and conditions.</Checkbox>
    <Checkbox v-model="newsletter">Send me the newsletter.</Checkbox>
  </div>
  <p class="state">newsletter: {{ newsletter }}</p>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-2);
}

.state {
  margin: var(--mm-space-3) 0 0;
  color: var(--mm-text-muted);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-sm);
}
</style>
