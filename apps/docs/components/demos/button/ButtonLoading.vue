<script setup lang="ts">
import { ref } from "vue";
import { Button } from "miniml-ui";

const saving = ref(false);

function save() {
  saving.value = true;
  setTimeout(() => (saving.value = false), 2000);
}
</script>

<template>
  <Button
    variant="primary"
    :loading="saving"
    loading-label="Saving changes"
    @click="save"
  >
    Save changes
  </Button>
</template>
