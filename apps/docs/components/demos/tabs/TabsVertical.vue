<script setup lang="ts">
import { ref } from "vue";
import { TabsRoot, TabsList, TabsTrigger, TabsContent } from "miniml-ui";

const tab = ref("general");
</script>

<template>
  <TabsRoot v-model="tab" orientation="vertical">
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
</template>

<style scoped>
.vertical {
  display: flex;
  gap: 1rem;
}

/* The panel sits beside the list, so it needs no space above it */
.vertical > .mm-tabs__content {
  padding-top: 0;
}
</style>
