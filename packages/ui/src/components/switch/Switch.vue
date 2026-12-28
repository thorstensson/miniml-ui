<script lang="ts">
/**
 * An on/off switch with its label: a native checkbox with
 * `role="switch"`, so screen readers announce it as on or off. Use a
 * boolean `v-model`. Attributes go to the `<input>`.
 */
export default {};
</script>

<script setup lang="ts">
export interface SwitchProps {
  /**
   * The value the switch submits with a form while it is on. Without
   * it, the browser submits `on`.
   */
  value?: string;
  /** Form field name. */
  name?: string;
  /** Disables the switch. */
  disabled?: boolean;
}

defineOptions({ name: "MinimlSwitch", inheritAttrs: false });

const { value, name, disabled = false } = defineProps<SwitchProps>();

/**
 * Whether the switch is on. Optional: without `v-model` the switch
 * keeps the state itself.
 */
const model = defineModel<boolean>({ default: false });

defineSlots<{
  /** The switch's label. It stays the same when the switch turns on or off. */
  default(): unknown;
}>();

function onChange(event: Event) {
  model.value = (event.target as HTMLInputElement).checked;
}
</script>

<template>
  <label class="mm-switch" :class="{ 'mm-switch--disabled': disabled }">
    <!-- role="switch" replaces the checkbox role; the native checked
         attribute holds the state, so there is no aria-checked -->
    <input
      v-bind="$attrs"
      type="checkbox"
      role="switch"
      class="mm-switch__input"
      :name="name"
      :value="value"
      :checked="model"
      :disabled="disabled || undefined"
      @change="onChange"
    />
    <span class="mm-switch__label"><slot /></span>
  </label>
</template>

<style>
:where(.mm-switch) {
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
 * The native input itself is the track: appearance: none keeps the
 * checkbox's behaviour and lets CSS draw it. The thumb is its ::before.
 * The padding is the gap between track and thumb.
 */
:where(.mm-switch__input) {
  appearance: none;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  flex-shrink: 0;
  width: 2rem;
  height: 1.25rem;
  margin: 0;
  padding: 2px;
  border: var(--mm-border-width) solid var(--mm-text-muted);
  border-radius: 9999px;
  background-color: var(--mm-bg);
  cursor: inherit;
  transition:
    background-color var(--mm-duration-fast) var(--mm-ease-out),
    border-color var(--mm-duration-fast) var(--mm-ease-out);
}

/*
 * The thumb: a circle as tall as the track's inside. On, it moves by the
 * track's width minus its height (2rem - 1.25rem): border and padding
 * are on both sides, so they cancel out.
 */
:where(.mm-switch__input)::before {
  content: "";
  height: 100%;
  aspect-ratio: 1;
  border-radius: 50%;
  background-color: var(--mm-text-muted);
  transition:
    transform var(--mm-duration-base) var(--mm-ease-out),
    background-color var(--mm-duration-fast) var(--mm-ease-out);
}

@media (hover: hover) {
  :where(.mm-switch:not(.mm-switch--disabled):hover .mm-switch__input) {
    border-color: var(--mm-text);
  }
}

:where(.mm-switch__input:checked) {
  border-color: var(--mm-contrast-green);
  background-color: var(--mm-contrast-green);
}

:where(.mm-switch__input:checked)::before {
  transform: translateX(0.75rem);
  background-color: var(--mm-bg);
}

:where(.mm-switch__input:focus-visible) {
  outline: var(--mm-focus-ring-width) solid var(--mm-focus-ring);
  outline-offset: var(--mm-focus-ring-offset);
}

:where(.mm-switch--disabled) {
  opacity: 0.5;
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  :where(.mm-switch__input)::before {
    transition: none;
  }
}

/*
 * In forced colours, backgrounds turn into the page colour (Canvas), so
 * the thumb would vanish into the track. A system colour set here is
 * kept (MDN, forced-colors); the thumb's position shows on or off.
 */
@media (forced-colors: active) {
  :where(.mm-switch__input)::before {
    background-color: CanvasText;
  }
}
</style>
