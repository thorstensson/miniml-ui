<script setup lang="ts">
import { FieldRoot, FieldLabel, FieldControl } from "miniml-ui";
</script>

<template>
  <FieldRoot class="field">
    <FieldLabel>Message</FieldLabel>
    <FieldControl as="textarea" rows="4" />
  </FieldRoot>
</template>

<style scoped>
.field {
  max-width: 24rem;
}
</style>
