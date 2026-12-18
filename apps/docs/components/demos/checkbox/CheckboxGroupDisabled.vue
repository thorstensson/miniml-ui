<script setup lang="ts">
import { Checkbox, CheckboxGroup } from "miniml-ui";
</script>

<template>
  <CheckboxGroup legend="Interests" disabled :model-value="['music']">
    <Checkbox value="coding">Coding</Checkbox>
    <Checkbox value="music">Music</Checkbox>
  </CheckboxGroup>
</template>
