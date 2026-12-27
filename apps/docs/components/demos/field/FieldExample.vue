<script setup lang="ts">
import { ref } from "vue";
import {
  FieldRoot,
  FieldLabel,
  FieldControl,
  FieldDescription,
} from "miniml-ui";

const fullName = ref("");
</script>

<template>
  <FieldRoot class="field">
    <FieldLabel>Full name</FieldLabel>
    <FieldControl v-model="fullName" autocomplete="name" />
    <FieldDescription>As it appears on your passport.</FieldDescription>
  </FieldRoot>
  <p class="state">fullName: {{ fullName }}</p>
</template>

<style scoped>
.field {
  max-width: 24rem;
}

.state {
  margin: var(--mm-space-3) 0 0;
  color: var(--mm-text-muted);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-sm);
}
</style>
