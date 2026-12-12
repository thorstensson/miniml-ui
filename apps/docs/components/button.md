<script setup lang="ts">
import { ref } from "vue";
import { Button } from "miniml-ui";
import { data } from "./meta.data";

const saving = ref(false);

function save() {
  saving.value = true;
  setTimeout(() => (saving.value = false), 2000);
}
</script>

# Button

<p v-html="data.Button.description" />

## Variants

<div :class="$style.demo">
  <Button variant="primary">Primary</Button>
  <Button variant="secondary">Secondary</Button>
  <Button variant="ghost">Ghost</Button>
  <Button variant="danger">Danger</Button>
</div>

```vue
<Button variant="primary">Primary</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="danger">Danger</Button>
```

## Loading

<div :class="$style.demo">
  <Button
    variant="primary"
    :loading="saving"
    loading-label="Saving changes"
    @click="save"
  >
    Save changes
  </Button>
</div>

```vue
<Button variant="primary" :loading="saving" loading-label="Saving changes">
  Save changes
</Button>
```

## API

<PropsTable component="Button" />

### Events

| Event | Payload | Description |
| --- | --- | --- |
| `click` | `MouseEvent` | Fires on click. Not emitted while `disabled` or `loading`. |

<style module>
.demo {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  padding: 1.5rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
}
</style>
