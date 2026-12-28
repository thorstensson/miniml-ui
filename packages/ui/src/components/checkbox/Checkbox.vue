<script lang="ts">
/**
 * A native checkbox with its label. Use it on its own with a boolean
 * `v-model`, inside a CheckboxGroup with a `value`, or with `parent` as
 * the group's checkbox that checks or unchecks the others. Attributes
 * go to the `<input>`.
 */
export default {};
</script>

<script setup lang="ts">
import { computed, toRef, useId, watchEffect } from "vue";
import { useCheckboxGroupContext } from "./context";

export interface CheckboxProps {
  /**
   * The value the checkbox submits with a form, and the value it adds
   * to CheckboxGroup's `v-model` when checked. Required inside a group,
   * except on the parent checkbox.
   */
  value?: string;
  /**
   * Form field name, for a checkbox on its own. Inside a group, the
   * group's `name` is used instead.
   */
  name?: string;
  /** Disables the checkbox. Inside a group, the parent leaves it as it is. */
  disabled?: boolean;
  /**
   * Makes this the group's parent checkbox: it shows whether all, some
   * or none of CheckboxGroup's `allValues` are checked, and checks or
   * unchecks them. It submits no value of its own. Only works inside a
   * CheckboxGroup.
   */
  parent?: boolean;
}

defineOptions({ name: "MinimlCheckbox", inheritAttrs: false });

const {
  value,
  name,
  disabled = false,
  parent = false,
} = defineProps<CheckboxProps>();

/**
 * Whether the checkbox is checked, for a checkbox on its own. Optional:
 * without `v-model` the checkbox keeps the state itself. Inside a
 * CheckboxGroup, the group's `v-model` holds the state instead.
 */
const model = defineModel<boolean>({ default: false });

defineSlots<{
  /** The checkbox's label. */
  default(): unknown;
}>();

const group = useCheckboxGroupContext();
const id = useId();

const isParent = computed(() => parent && group !== null);

const checked = computed(() => {
  if (group && isParent.value) {
    return group.parentState.value === true;
  }
  if (group && value !== undefined) {
    return group.value.value.includes(value);
  }
  return model.value;
});

const indeterminate = computed(
  () => group !== null && isParent.value && group.parentState.value === "mixed",
);

// The parent submits nothing: an input without a name is left out
const inputName = computed(() => {
  if (isParent.value) {
    return undefined;
  }
  return group?.name.value ?? name;
});

const isDisabled = computed(() => disabled || group?.disabled.value === true);

const ariaControls = computed(() => {
  if (!group || !isParent.value) {
    return undefined;
  }
  const ids = group.controlledIds.value;
  return ids.length > 0 ? ids.join(" ") : undefined;
});

// Tells the group this checkbox exists, so the parent can point at it
// and leave it alone while it is disabled
const disabledRef = toRef(() => disabled);

watchEffect((onCleanup) => {
  if (!group || isParent.value || value === undefined) {
    return;
  }
  onCleanup(group.register(value, { id, disabled: disabledRef }));
});

function onChange(event: Event) {
  const input = event.target as HTMLInputElement;

  if (group && isParent.value) {
    group.toggleAll();
    // The browser has already flipped the box. Set it to the group's
    // state, which Vue doesn't re-apply when that state didn't change.
    input.checked = group.parentState.value === true;
    input.indeterminate = group.parentState.value === "mixed";
  } else if (group && value !== undefined) {
    group.setChecked(value, input.checked);
  } else {
    model.value = input.checked;
  }
}
</script>

<template>
  <label class="mm-checkbox" :class="{ 'mm-checkbox--disabled': isDisabled }">
    <!-- indeterminate is a DOM property only; there is no HTML attribute -->
    <input
      v-bind="$attrs"
      :id="id"
      type="checkbox"
      class="mm-checkbox__input"
      :name="inputName"
      :value="value"
      :checked="checked"
      :indeterminate="indeterminate"
      :disabled="disabled || undefined"
      :aria-controls="ariaControls"
      @change="onChange"
    />
    <span class="mm-checkbox__label"><slot /></span>
  </label>
</template>

<style>
:where(.mm-checkbox) {
  display: inline-flex;
  align-items: center;
  gap: var(--mm-space-2);
  color: var(--mm-text);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-md);
  line-height: var(--mm-line-height-tight);
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

/*
 * The native input itself is the box: appearance: none keeps the
 * checkbox's behaviour and lets CSS draw it. The mark is its ::before.
 */
:where(.mm-checkbox__input) {
  appearance: none;
  box-sizing: border-box;
  display: grid;
  place-content: center;
  flex-shrink: 0;
  width: 1rem;
  height: 1rem;
  margin: 0;
  border: var(--mm-border-width) solid var(--mm-text-muted);
  border-radius: var(--mm-radius-sm);
  background-color: var(--mm-bg);
  color: var(--mm-contrast-green);
  cursor: inherit;
  transition: border-color var(--mm-duration-fast) var(--mm-ease-out);
}

/*
 * The check: two borders of a small box, the right one the stem and
 * the bottom one the kick, turned 40deg. In forced colours, border
 * colours are replaced with a system colour (MDN, forced-colors).
 */
:where(.mm-checkbox__input)::before {
  content: "";
  box-sizing: border-box;
  width: 0.3125rem;
  height: 0.5625rem;
  border-right: 2px solid currentColor;
  border-bottom: 2px solid currentColor;
  transform: translateY(-10%) rotate(40deg);
  opacity: 0;
  transition: opacity var(--mm-duration-fast) var(--mm-ease-out);
}

@media (hover: hover) {
  :where(.mm-checkbox:not(.mm-checkbox--disabled):hover .mm-checkbox__input) {
    border-color: var(--mm-text);
  }
}

:where(.mm-checkbox__input:checked, .mm-checkbox__input:indeterminate) {
  border-color: var(--mm-contrast-green);
}

:where(.mm-checkbox__input:checked)::before {
  opacity: 1;
}

/* Mixed, on a parent checkbox: a short dash, the bottom border of a flat box */
:where(.mm-checkbox__input:indeterminate)::before {
  width: 0.5rem;
  height: 0;
  border-right: 0;
  transform: none;
  opacity: 1;
}

:where(.mm-checkbox__input:focus-visible) {
  outline: var(--mm-focus-ring-width) solid var(--mm-focus-ring);
  outline-offset: var(--mm-focus-ring-offset);
}

:where(.mm-checkbox--disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>
