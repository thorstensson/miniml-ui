<script setup lang="ts">
import { FieldRoot, FieldLabel, Select, SelectOption } from "miniml-ui";
</script>

<template>
  <FieldRoot class="field">
    <FieldLabel>City</FieldLabel>
    <Select placeholder="Choose a city">
      <optgroup label="Sweden">
        <SelectOption value="stockholm">Stockholm</SelectOption>
        <SelectOption value="malmo" disabled>Malmö</SelectOption>
      </optgroup>
      <optgroup label="Japan">
        <SelectOption value="tokyo">Tokyo</SelectOption>
        <SelectOption value="osaka">Osaka</SelectOption>
      </optgroup>
    </Select>
  </FieldRoot>
</template>

<style scoped>
.field {
  max-width: 24rem;
}
</style>
