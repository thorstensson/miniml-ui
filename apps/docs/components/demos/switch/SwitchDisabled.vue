<script setup lang="ts">
import { Switch } from "miniml-ui";
</script>

<template>
  <div class="stack">
    <Switch disabled>Off and disabled</Switch>
    <Switch :model-value="true" disabled>On and disabled</Switch>
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-2);
}
</style>
