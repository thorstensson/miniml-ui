<script setup lang="ts">
import { Radio, RadioGroup } from "miniml-ui";
</script>

<template>
  <RadioGroup legend="Size">
    <Radio value="small">Small</Radio>
    <Radio value="medium" disabled>Medium</Radio>
    <Radio value="large">Large</Radio>
  </RadioGroup>
</template>
