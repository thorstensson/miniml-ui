<script setup lang="ts">
import { computed } from "vue";
import { data } from "../../components/meta.data";

const { component, level = 3 } = defineProps<{
  /** Component name as listed in components/meta.data.ts, e.g. "Button". */
  component: string;
  /** Heading level for "Props" and "Slots", to fit the page's outline. */
  level?: 3 | 4;
}>();

const heading = computed(() => `h${level}`);

// Descriptions arrive as escaped HTML, formatted by the loader
const doc = computed(() => data[component]);
</script>

<template>
  <div v-if="!doc" class="warning custom-block">
    <p>No API data for "{{ component }}". Add it to components/meta.data.ts.</p>
  </div>

  <template v-else>
    <component :is="heading" v-if="doc.props.length">Props</component>
    <table v-if="doc.props.length">
      <thead>
        <tr>
          <th>Prop</th>
          <th>Type</th>
          <th>Default</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="prop in doc.props" :key="prop.name">
          <td>
            <code>{{ prop.name }}</code>
            <span v-if="prop.required"> (required)</span>
          </td>
          <td><code>{{ prop.type }}</code></td>
          <td>
            <code v-if="prop.default">{{ prop.default }}</code>
            <span v-else>–</span>
          </td>
          <td v-html="prop.description" />
        </tr>
      </tbody>
    </table>

    <component :is="heading" v-if="doc.slots.length">Slots</component>
    <table v-if="doc.slots.length">
      <thead>
        <tr>
          <th>Slot</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="slot in doc.slots" :key="slot.name">
          <td><code>{{ slot.name }}</code></td>
          <td v-html="slot.description" />
        </tr>
      </tbody>
    </table>
  </template>
</template>
