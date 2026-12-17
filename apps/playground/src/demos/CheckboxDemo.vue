<script setup lang="ts">
import { ref } from "vue";
import { Button, Checkbox, CheckboxGroup } from "miniml-ui";

const accepted = ref(false);

const notify = ref<string[]>(["email", "security"]);
const all = ["email", "sms", "push", "security"];

const submitted = ref("");

function onSubmit(event: Event) {
  const form = event.target as HTMLFormElement;
  const pairs: string[] = [];
  new FormData(form).forEach((value, key) => {
    pairs.push(`${key}=${String(value)}`);
  });
  submitted.value = pairs.join("&") || "(nothing)";
}
</script>

<template>
  <section class="demo-section">
    <h2 class="demo-heading">On its own</h2>
    <div class="stack">
      <Checkbox>Accept terms and conditions.</Checkbox>
      <Checkbox v-model="accepted">Send me the newsletter.</Checkbox>
    </div>
    <p class="demo-note">
      The first has no v-model and keeps its own state. The second has
      v-model: {{ accepted }}. Click the text or the box; Tab and Space work
      too.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Disabled</h2>
    <div class="stack">
      <Checkbox disabled>Unchecked and disabled</Checkbox>
      <Checkbox :model-value="true" disabled>Checked and disabled</Checkbox>
    </div>
    <p class="demo-note">Neither can be changed, and Tab skips both.</p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Group with a parent checkbox, in a form</h2>
    <form @submit.prevent="onSubmit">
      <CheckboxGroup
        v-model="notify"
        legend="Notifications"
        name="notify"
        :all-values="all"
      >
        <Checkbox parent>All notifications</Checkbox>
        <div class="children">
          <Checkbox value="email">Email</Checkbox>
          <Checkbox value="sms">SMS</Checkbox>
          <Checkbox value="push">Push</Checkbox>
          <Checkbox value="security" disabled>
            Security alerts (always on)
          </Checkbox>
        </div>
      </CheckboxGroup>
      <div class="actions">
        <Button type="submit" size="sm">Submit</Button>
      </div>
    </form>
    <p class="demo-note">
      v-model: {{ notify }} · Submitted: {{ submitted || "not yet" }}
    </p>
    <p class="demo-note">
      The parent is mixed while only some are checked. Clicking it checks all,
      clicking again unchecks all, but Security alerts is disabled and keeps
      its state, so the parent stays mixed. Submit lists each checked value
      under notify; the parent sends nothing. Security alerts is disabled, so
      the browser leaves it out of the form data.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Disabled group</h2>
    <CheckboxGroup legend="Interests" disabled :model-value="['music']">
      <Checkbox value="coding">Coding</Checkbox>
      <Checkbox value="music">Music</Checkbox>
    </CheckboxGroup>
    <p class="demo-note">
      disabled on the group disables the fieldset, and with it every checkbox
      inside.
    </p>
  </section>
</template>

<style scoped>
.stack {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-2);
}

/* The parent's checkboxes, indented under it */
.children {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-2);
  padding-left: var(--mm-space-5);
}

.actions {
  margin-top: var(--mm-space-3);
}
</style>
