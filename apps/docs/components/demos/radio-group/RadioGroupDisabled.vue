<script setup lang="ts">
import { Radio, RadioGroup } from "miniml-ui";
</script>

<template>
  <RadioGroup legend="Plan" disabled model-value="free">
    <Radio value="free">Free</Radio>
    <Radio value="pro">Pro</Radio>
  </RadioGroup>
</template>
