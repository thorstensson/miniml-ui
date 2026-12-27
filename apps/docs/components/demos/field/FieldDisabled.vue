<script setup lang="ts">
import { FieldRoot, FieldLabel, FieldControl } from "miniml-ui";
</script>

<template>
  <FieldRoot class="field">
    <FieldLabel>Account ID</FieldLabel>
    <FieldControl model-value="A-20481" disabled />
  </FieldRoot>
</template>

<style scoped>
.field {
  max-width: 24rem;
}
</style>
