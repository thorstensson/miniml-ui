<script setup lang="ts">
import { ref } from "vue";
import { FieldRoot, FieldLabel, Select, SelectOption } from "miniml-ui";

const country = ref<string>();
</script>

<template>
  <FieldRoot class="field">
    <FieldLabel>Country</FieldLabel>
    <Select v-model="country" placeholder="Choose a country">
      <SelectOption value="br">
        <img src="/miniml-ui.svg" alt="" class="flag" /> Brazil
      </SelectOption>
      <SelectOption value="jp">
        <img src="/miniml-ui.svg" alt="" class="flag" /> Japan
      </SelectOption>
      <SelectOption value="se">
        <img src="/miniml-ui.svg" alt="" class="flag" /> Sweden
      </SelectOption>
    </Select>
  </FieldRoot>
  <p class="state">country: {{ country ?? "undefined" }}</p>
</template>

<style scoped>
.field {
  max-width: 24rem;
}

.flag {
  width: auto;
  height: 0.75rem;
}

.state {
  margin: var(--mm-space-3) 0 0;
  color: var(--mm-text-muted);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-sm);
}
</style>
