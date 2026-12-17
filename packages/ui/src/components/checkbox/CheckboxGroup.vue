<script lang="ts">
/**
 * A group of related checkboxes, rendered as a `<fieldset>` with its
 * `legend`. It holds the values of the checked checkboxes, and gives
 * them a shared `name`, so a form submits each checked value under it.
 */
export default {};
</script>

<script setup lang="ts">
import { computed, provide, shallowReactive } from "vue";
import { CheckboxGroupKey, type CheckboxEntry, type ParentState } from "./context";

export interface CheckboxGroupProps {
  /** The group's visible label, rendered as the fieldset's `<legend>`. */
  legend?: string;
  /**
   * Form field name for every checkbox in the group. Each checked
   * checkbox submits its `value` under this name.
   */
  name?: string;
  /**
   * Disables every checkbox in the group, through the fieldset's native
   * `disabled`.
   */
  disabled?: boolean;
  /**
   * Every value the group's parent checkbox (a Checkbox with `parent`)
   * controls. The parent is checked when all of them are checked,
   * unchecked when none are, and mixed otherwise.
   */
  allValues?: string[];
}

defineOptions({ name: "MinimlCheckboxGroup" });

const {
  legend,
  name,
  disabled = false,
  allValues = [],
} = defineProps<CheckboxGroupProps>();

/**
 * The `value`s of the checked checkboxes. Optional: without `v-model`
 * the group keeps the state itself.
 */
const model = defineModel<string[]>({ default: () => [] });

defineSlots<{
  /** The group's Checkboxes, including an optional parent checkbox. */
  default(): unknown;
}>();

// The checkboxes in the group, by value: their input ids and whether
// they are disabled
const entries = shallowReactive(new Map<string, CheckboxEntry>());

function register(value: string, entry: CheckboxEntry) {
  entries.set(value, entry);
  return () => {
    if (entries.get(value) === entry) {
      entries.delete(value);
    }
  };
}

function isDisabled(value: string) {
  return disabled || entries.get(value)?.disabled.value === true;
}

const parentState = computed<ParentState>(() => {
  const checked = allValues.filter((v) => model.value.includes(v)).length;
  if (checked === 0) {
    return false;
  }
  return checked === allValues.length ? true : "mixed";
});

const controlledIds = computed(() =>
  allValues.flatMap((v) => {
    const id = entries.get(v)?.id;
    return id ? [id] : [];
  }),
);

// Always assigns a new array: changing the old one in place would not
// update v-model
function setChecked(value: string, checked: boolean) {
  const has = model.value.includes(value);
  if (checked && !has) {
    model.value = [...model.value, value];
  } else if (!checked && has) {
    model.value = model.value.filter((v) => v !== value);
  }
}

// A click on the parent checks every enabled checkbox it controls, or
// unchecks them when they are all checked already. Disabled checkboxes
// keep their state.
function toggleAll() {
  const enabled = allValues.filter((v) => !isDisabled(v));
  const allChecked = enabled.every((v) => model.value.includes(v));

  model.value = allChecked
    ? model.value.filter((v) => !enabled.includes(v))
    : [...model.value, ...enabled.filter((v) => !model.value.includes(v))];
}

provide(CheckboxGroupKey, {
  value: computed(() => model.value),
  name: computed(() => name),
  disabled: computed(() => disabled),
  parentState,
  controlledIds,
  setChecked,
  toggleAll,
  register,
});
</script>

<template>
  <fieldset class="mm-checkbox-group" :disabled="disabled || undefined">
    <legend v-if="legend" class="mm-checkbox-group__legend">
      {{ legend }}
    </legend>
    <slot />
  </fieldset>
</template>

<style>
:where(.mm-checkbox-group) {
  display: flex;
  flex-direction: column;
  gap: var(--mm-space-2);
  min-inline-size: 0;
  margin: 0;
  padding: 0;
  border: 0;
}

:where(.mm-checkbox-group__legend) {
  margin-bottom: var(--mm-space-2);
  padding: 0;
  color: var(--mm-text);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-md);
  font-weight: var(--mm-font-weight-medium);
  line-height: var(--mm-line-height-tight);
}
</style>
