<script setup lang="ts">
import { Button, FieldRoot, FieldLabel, FieldControl } from "miniml-ui";
</script>

<template>
  <form class="row" @submit.prevent>
    <FieldRoot class="grow">
      <FieldLabel>Search</FieldLabel>
      <FieldControl type="search" />
    </FieldRoot>
    <Button type="submit">Search</Button>
  </form>
</template>

<style scoped>
.row {
  display: flex;
  align-items: flex-end;
  gap: var(--mm-space-2);
  max-width: 24rem;
}

.grow {
  flex: 1;
}
</style>
