<script setup lang="ts">
import { ref } from "vue";
import { Switch } from "miniml-ui";

const wifi = ref(true);
</script>

<template>
  <div class="stack">
    <Switch>Airplane mode</Switch>
    <Switch v-model="wifi">Wi-Fi</Switch>
  </div>
  <p class="state">wifi: {{ wifi }}</p>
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
