<script setup lang="ts">
import { ref } from "vue";
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from "miniml-ui";

const tab = ref("profile");
</script>

<template>
  <TabsRoot v-model="tab">
    <TabsList aria-label="Account settings">
      <TabsTrigger value="profile">Profile</TabsTrigger>
      <TabsTrigger value="password">Password</TabsTrigger>
      <TabsTrigger value="billing" disabled>Billing</TabsTrigger>
      <TabsTrigger value="notifications">Notifications</TabsTrigger>
    </TabsList>
    <TabsContent value="profile">Your name and photo.</TabsContent>
    <TabsContent value="password">Change your password.</TabsContent>
    <TabsContent value="billing">Billing details.</TabsContent>
    <TabsContent value="notifications">Choose what you hear about.</TabsContent>
  </TabsRoot>
</template>
