<script lang="ts">
/**
 * One option in a RadioGroup: a native radio with its label. Attributes
 * go to the `<input>`.
 */
export default {};
</script>

<script setup lang="ts">
import { computed } from "vue";
import { useRadioGroupContext } from "./context";

export interface RadioProps {
  /**
   * The radio's value: what RadioGroup's `v-model` holds and a form
   * submits when this radio is chosen.
   */
  value: string;
  /** Disables this radio. */
  disabled?: boolean;
}

defineOptions({ name: "MinimlRadio", inheritAttrs: false });

const { value, disabled = false } = defineProps<RadioProps>();

defineSlots<{
  /** The radio's label. */
  default(): unknown;
}>();

const group = useRadioGroupContext();

const isDisabled = computed(() => disabled || group.disabled.value);
</script>

<template>
  <label class="mm-radio" :class="{ 'mm-radio--disabled': isDisabled }">
    <!-- change fires only on the radio that becomes chosen -->
    <input
      v-bind="$attrs"
      type="radio"
      class="mm-radio__input"
      :name="group.name.value"
      :value="value"
      :checked="group.value.value === value"
      :required="group.required.value"
      :disabled="disabled || undefined"
      @change="group.select(value)"
    />
    <span class="mm-radio__label"><slot /></span>
  </label>
</template>

<style>
:where(.mm-radio) {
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
 * The native input itself is the circle: appearance: none keeps the
 * radio's behaviour and lets CSS draw it. The dot is its ::before.
 */
:where(.mm-radio__input) {
  appearance: none;
  box-sizing: border-box;
  display: grid;
  place-content: center;
  flex-shrink: 0;
  width: 1rem;
  height: 1rem;
  margin: 0;
  border: var(--mm-border-width) solid var(--mm-text-muted);
  border-radius: 50%;
  background-color: var(--mm-bg);
  cursor: inherit;
  transition: border-color var(--mm-duration-fast) var(--mm-ease-out);
}

:where(.mm-radio__input)::before {
  content: "";
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background-color: var(--mm-contrast-green);
  opacity: 0;
  transition: opacity var(--mm-duration-fast) var(--mm-ease-out);
}

@media (hover: hover) {
  :where(.mm-radio:not(.mm-radio--disabled):hover .mm-radio__input) {
    border-color: var(--mm-text);
  }
}

:where(.mm-radio__input:checked) {
  border-color: var(--mm-contrast-green);
}

:where(.mm-radio__input:checked)::before {
  opacity: 1;
}

:where(.mm-radio__input:focus-visible) {
  outline: var(--mm-focus-ring-width) solid var(--mm-focus-ring);
  outline-offset: var(--mm-focus-ring-offset);
}

:where(.mm-radio--disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}

/*
 * In forced colours, backgrounds turn into the page colour (Canvas), so
 * the dot would vanish. A system colour set here is kept (MDN,
 * forced-colors).
 */
@media (forced-colors: active) {
  :where(.mm-radio__input)::before {
    background-color: CanvasText;
  }
}
</style>
