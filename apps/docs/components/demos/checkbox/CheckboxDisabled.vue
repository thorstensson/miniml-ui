<script setup lang="ts">
import { Checkbox } from "miniml-ui";
</script>

<template>
  <div class="stack">
    <Checkbox disabled>Unchecked and disabled</Checkbox>
    <Checkbox :model-value="true" disabled>Checked and disabled</Checkbox>
  </div>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-2);
}
</style>
