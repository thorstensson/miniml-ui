<script setup lang="ts">
import { ref } from "vue";
import {
  Button,
  FieldControl,
  FieldDescription,
  FieldError,
  FieldLabel,
  FieldRoot,
} from "miniml-ui";

const name = ref("");

const submitted = ref("");

function onSubmit(event: Event) {
  const form = event.target as HTMLFormElement;
  const pairs: string[] = [];
  new FormData(form).forEach((value, key) => {
    pairs.push(`${key}=${String(value)}`);
  });
  submitted.value = pairs.join("&") || "(nothing)";
}

// Stands in for a server that answers after a submit
const username = ref("");
const usernameError = ref("");

function checkUsername() {
  usernameError.value =
    username.value.trim().toLowerCase() === "admin"
      ? "That username is taken. Try another one."
      : "";
}

function onUsernameInput() {
  usernameError.value = "";
}
</script>

<template>
  <section class="demo-section">
    <h2 class="demo-heading">On its own</h2>
    <div class="form">
      <FieldRoot>
        <FieldLabel>Full name</FieldLabel>
        <FieldControl v-model="name" autocomplete="name" />
        <FieldDescription>As it appears on your passport.</FieldDescription>
      </FieldRoot>
    </div>
    <p class="demo-note">
      v-model: "{{ name }}". Click the label: the input gets focus. A screen
      reader reads the description with the input.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Checked on submit</h2>
    <form class="form" @submit.prevent="onSubmit">
      <FieldRoot>
        <FieldLabel>Email</FieldLabel>
        <FieldControl name="email" type="email" autocomplete="email" required />
        <FieldDescription>We only use it to send your receipt.</FieldDescription>
        <FieldError />
      </FieldRoot>
      <FieldRoot>
        <FieldLabel>Order number</FieldLabel>
        <FieldControl
          name="order"
          inputmode="numeric"
          pattern="[0-9]{6}"
          required
        />
        <FieldDescription>Six digits, from your confirmation.</FieldDescription>
        <FieldError />
      </FieldRoot>
      <div>
        <Button type="submit" size="sm">Submit</Button>
      </div>
    </form>
    <p class="demo-note">Submitted: {{ submitted || "not yet" }}</p>
    <p class="demo-note">
      Nothing shows until you submit. Submit empty: both fields show the
      browser's message in place of its bubble, and Email gets focus. Type a
      valid value: that message goes away as you type.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Your own error</h2>
    <form class="form" @submit.prevent="checkUsername">
      <FieldRoot :error="usernameError">
        <FieldLabel>Username</FieldLabel>
        <FieldControl
          v-model="username"
          name="username"
          autocomplete="username"
          @input="onUsernameInput"
        />
        <FieldError />
      </FieldRoot>
      <div>
        <Button type="submit" size="sm">Check</Button>
      </div>
    </form>
    <p class="demo-note">
      Type "admin" and press Check: the error comes from the page, as a
      server's answer would. Typing again clears it.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Textarea</h2>
    <div class="form">
      <FieldRoot>
        <FieldLabel>Message</FieldLabel>
        <FieldControl as="textarea" rows="4" />
      </FieldRoot>
    </div>
    <p class="demo-note">It can be made taller by dragging its corner.</p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Disabled</h2>
    <div class="form">
      <FieldRoot>
        <FieldLabel>Account ID</FieldLabel>
        <FieldControl model-value="A-20481" disabled />
      </FieldRoot>
    </div>
    <p class="demo-note">It can't be changed, and Tab skips it.</p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Next to a button</h2>
    <form class="row" @submit.prevent>
      <FieldRoot class="grow">
        <FieldLabel>Search</FieldLabel>
        <FieldControl type="search" />
      </FieldRoot>
      <Button type="submit">Search</Button>
    </form>
    <p class="demo-note">
      The input and a medium Button are both 2.25rem (36px) tall.
    </p>
  </section>
</template>

<style scoped>
.form {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-4);
  max-width: 24rem;
}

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
