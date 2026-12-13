<script setup lang="ts">
import { ref } from "vue";
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from "miniml-ui";

const account = ref("profile");
const manual = ref("overview");
const vertical = ref("general");
const narrow = ref("one");

const name = ref("");

const many = ["one", "two", "three", "four", "five", "six", "seven", "eight"];
</script>

<template>
  <section class="demo-section">
    <h2 class="demo-heading">Automatic activation</h2>
    <TabsRoot v-model="account">
      <TabsList aria-label="Account settings">
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
        <TabsTrigger value="notifications">Notifications</TabsTrigger>
      </TabsList>
      <TabsContent value="profile">
        <label class="field">
          Name
          <input v-model="name" type="text" />
        </label>
      </TabsContent>
      <TabsContent value="password">Change your password here.</TabsContent>
      <TabsContent value="billing">Billing is disabled.</TabsContent>
      <TabsContent value="notifications">
        Choose what you hear about.
      </TabsContent>
    </TabsRoot>
    <p class="demo-note">
      value: {{ account }} · Billing is disabled, so arrow keys skip it. Type a
      name, switch tabs and come back: the panel stays mounted.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Manual activation</h2>
    <TabsRoot v-model="manual" activation="manual">
      <TabsList aria-label="Project">
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
        <TabsTrigger value="settings">Settings</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">Project overview.</TabsContent>
      <TabsContent value="activity">Recent activity.</TabsContent>
      <TabsContent value="settings">Project settings.</TabsContent>
    </TabsRoot>
    <p class="demo-note">
      value: {{ manual }} · Arrow keys move focus only; Enter or Space selects.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Vertical</h2>
    <TabsRoot v-model="vertical" orientation="vertical">
      <div class="vertical">
        <TabsList aria-label="Preferences">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="shortcuts">Shortcuts</TabsTrigger>
        </TabsList>
        <TabsContent value="general">General preferences.</TabsContent>
        <TabsContent value="appearance">Theme and density.</TabsContent>
        <TabsContent value="shortcuts">Keyboard shortcuts.</TabsContent>
      </div>
    </TabsRoot>
    <p class="demo-note">
      value: {{ vertical }} · Up and Down move between tabs; Left and Right
      are left alone.
    </p>
  </section>

  <section class="demo-section">
    <h2 class="demo-heading">Narrow width</h2>
    <div class="narrow">
      <TabsRoot v-model="narrow">
        <TabsList aria-label="Numbers">
          <TabsTrigger v-for="n in many" :key="n" :value="n">
            Tab {{ n }}
          </TabsTrigger>
        </TabsList>
        <TabsContent v-for="n in many" :key="n" :value="n">
          Panel {{ n }}.
        </TabsContent>
      </TabsRoot>
    </div>
    <p class="demo-note">
      value: {{ narrow }} · The list scrolls sideways instead of wrapping.
    </p>
  </section>
</template>

<style scoped>
.vertical {
  display: flex;
  gap: var(--mm-space-4);
}

.vertical > :deep(.mm-tabs__content) {
  padding-top: 0;
}

.narrow {
  max-width: 20rem;
}

.field {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-1);
  font-size: var(--mm-font-size-sm);
  color: var(--mm-text-muted);
}

.field input {
  max-width: 16rem;
  padding: var(--mm-space-2);
  border: var(--mm-border-width) solid var(--mm-border);
  border-radius: var(--mm-radius-sm);
  background: var(--mm-bg);
  color: var(--mm-text);
  font: inherit;
  font-size: var(--mm-font-size-md);
}
</style>
