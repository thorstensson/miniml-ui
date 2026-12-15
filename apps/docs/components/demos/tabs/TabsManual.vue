<script setup lang="ts">
import { ref } from "vue";
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from "miniml-ui";

const tab = ref("overview");
</script>

<template>
  <TabsRoot v-model="tab" activation="manual">
    <TabsList aria-label="Project">
      <TabsTrigger value="overview">Overview</TabsTrigger>
      <TabsTrigger value="activity">Activity</TabsTrigger>
      <TabsTrigger value="settings">Settings</TabsTrigger>
    </TabsList>
    <TabsContent value="overview">Project overview.</TabsContent>
    <TabsContent value="activity">Recent activity.</TabsContent>
    <TabsContent value="settings">Project settings.</TabsContent>
  </TabsRoot>
</template>
