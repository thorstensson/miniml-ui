<script setup lang="ts">
import { ref } from "vue";
import {
  Button,
  FieldRoot,
  FieldLabel,
  FieldControl,
  FieldError,
} from "miniml-ui";

const username = ref("");
const error = ref("");

// Stands in for a server that answers after a submit
function checkUsername() {
  error.value =
    username.value.trim().toLowerCase() === "admin"
      ? "That username is taken. Try another one."
      : "";
}
</script>

<template>
  <form class="form" @submit.prevent="checkUsername">
    <FieldRoot :error="error">
      <FieldLabel>Username</FieldLabel>
      <FieldControl
        v-model="username"
        name="username"
        autocomplete="username"
        @input="error = ''"
      />
      <FieldError />
    </FieldRoot>
    <div>
      <Button type="submit" size="sm">Check</Button>
    </div>
  </form>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-4);
  max-width: 24rem;
}
</style>
