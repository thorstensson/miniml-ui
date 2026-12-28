<script setup lang="ts">
import { FieldRoot, FieldLabel, Select, SelectOption } from "miniml-ui";
</script>

<template>
  <FieldRoot class="field">
    <FieldLabel>Plan</FieldLabel>
    <Select model-value="free" disabled>
      <SelectOption value="free">Free</SelectOption>
      <SelectOption value="pro">Pro</SelectOption>
    </Select>
  </FieldRoot>
</template>

<style scoped>
.field {
  max-width: 24rem;
}
</style>
