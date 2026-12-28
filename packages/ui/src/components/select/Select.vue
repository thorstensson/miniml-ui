<script lang="ts">
/**
 * A native `<select>` holding SelectOptions, to choose one from. In
 * browsers that support it, the list is styled too and options can show
 * images. Other browsers show their own list, with the text only.
 * Attributes go to the `<select>`. Inside a FieldRoot it is the field's
 * control.
 */
export default {};
</script>

<script setup lang="ts">
import { h, inject, onMounted, provide, useTemplateRef, watch } from "vue";
import { FieldKey } from "../field/context";
import { useFieldControl } from "../field/useFieldControl";
import { SelectKey } from "./context";

export interface SelectProps {
  /**
   * Text shown while nothing is chosen. It can't be chosen itself. Set it
   * whenever the select is `required`.
   */
  placeholder?: string;
  /** Form field name. A form submits the chosen option's `value` under it. */
  name?: string;
  /**
   * Makes a choice required: the browser stops the form from submitting
   * while nothing is chosen.
   */
  required?: boolean;
  /** Disables the select. */
  disabled?: boolean;
}

defineOptions({ name: "MinimlSelect", inheritAttrs: false });

const {
  placeholder,
  name,
  required = false,
  disabled = false,
} = defineProps<SelectProps>();

/**
 * The value of the chosen option. Optional: without `v-model` the select
 * keeps the choice itself. Nothing is chosen while it is undefined or
 * empty.
 */
const model = defineModel<string>();

defineSlots<{
  /** The SelectOptions. A native `<optgroup>` can group them. */
  default(): unknown;
}>();

const field = inject(FieldKey, null);
const el = useTemplateRef<HTMLSelectElement>("select-el");
const { describedBy, ariaInvalid, recheck, onInvalid } = useFieldControl(
  field,
  el,
);

// The closed box: the browser copies the chosen option into
// <selectedcontent>. Browsers without a styleable select ignore both.
// Made with h(), because Vue 3.5's template compiler warns about a
// <button> in a <select> and doesn't know <selectedcontent>.
const ChosenBox = () =>
  h("button", { type: "button", class: "mm-select__button" }, [
    h("selectedcontent", { class: "mm-select__chosen" }),
  ]);

// The native select follows v-model. A value without an option leaves
// nothing chosen.
function sync() {
  const node = el.value;
  const value = model.value ?? "";
  if (node && node.value !== value) {
    node.value = value;
  }
}

function refreshChosen() {
  const node = el.value;
  const chosen = node?.querySelector("selectedcontent");
  if (!node || !chosen) return;
  const content = node.selectedOptions[0]?.childNodes ?? [];
  chosen.replaceChildren(
    ...Array.from(content, (child) => child.cloneNode(true)),
  );
}

provide(SelectKey, {
  initialValue: model.value ?? "",
  sync,
  refreshChosen,
});

onMounted(() => {
  sync();
  refreshChosen();
});

watch(
  model,
  () => {
    sync();
    recheck();
  },
  { flush: "post" },
);

function onChange(event: Event) {
  model.value = (event.target as HTMLSelectElement).value;
  recheck();
}
</script>

<template>
  <span class="mm-select">
    <!-- Older browsers drop the button and the images from HTML that a
         server rendered. Vue adds them back; the attribute keeps it from
         warning about the difference -->
    <select
      :id="field?.controlId"
      ref="select-el"
      class="mm-select__control"
      :name="name"
      :required="required"
      :disabled="disabled || undefined"
      :aria-describedby="describedBy"
      :aria-invalid="ariaInvalid"
      data-allow-mismatch="children"
      v-bind="$attrs"
      @change="onChange"
      @invalid="onInvalid"
    >
      <ChosenBox />
      <option v-if="placeholder !== undefined" value="" hidden>
        {{ placeholder }}
      </option>
      <slot />
    </select>
  </span>
</template>

<style>
/*
 * The wrapper holds the arrow for browsers that can't style the list:
 * ::before and ::after don't work on a select itself (MDN).
 */
:where(.mm-select) {
  position: relative;
  display: block;
  width: 100%;
}

/* The box has the same size and colours as FieldControl's input */
:where(.mm-select__control) {
  appearance: none;
  box-sizing: border-box;
  display: block;
  width: 100%;
  min-height: 2.25rem;
  margin: 0;
  padding: calc(var(--mm-space-2) - var(--mm-border-width)) var(--mm-space-3);
  padding-inline-end: calc(var(--mm-space-3) + var(--mm-space-5));
  border: var(--mm-border-width) solid var(--mm-text-muted);
  border-radius: var(--mm-radius-md);
  background-color: var(--mm-bg);
  color: var(--mm-text);
  font-family: var(--mm-font-sans);
  font-size: var(--mm-font-size-lg);
  line-height: var(--mm-line-height-tight);
  cursor: pointer;
  transition: border-color var(--mm-duration-fast) var(--mm-ease-out);
}

/* The same chevron as the Accordion's */
:where(.mm-select)::after {
  content: "";
  position: absolute;
  top: 50%;
  inset-inline-end: var(--mm-space-4);
  box-sizing: border-box;
  width: 0.5rem;
  height: 0.5rem;
  border-right: 2px solid var(--mm-text-muted);
  border-bottom: 2px solid var(--mm-text-muted);
  transform: translateY(-75%) rotate(45deg);
  pointer-events: none;
}

@media (hover: hover) {
  :where(.mm-select__control:not(:disabled):hover) {
    border-color: var(--mm-text);
  }
}

:where(.mm-select__control:focus-visible) {
  outline: var(--mm-focus-ring-width) solid var(--mm-focus-ring);
  outline-offset: var(--mm-focus-ring-offset);
}

:where(.mm-select__control[aria-invalid="true"]) {
  border-color: var(--mm-danger);
}

:where(.mm-select__control:disabled) {
  cursor: not-allowed;
}

/* On the wrapper, so the arrow fades with the box */
:where(.mm-select:has(> .mm-select__control:disabled)) {
  opacity: 0.5;
}

/*
 * Browsers that can style the whole select. Both the select and its list,
 * ::picker(select), have to ask for it. A pseudo-element can't go inside
 * :where(), so it stands after it.
 */
@supports (appearance: base-select) {
  :where(.mm-select__control),
  :where(.mm-select__control)::picker(select) {
    appearance: base-select;
  }

  :where(.mm-select)::after {
    content: none;
  }

  :where(.mm-select__control) {
    display: flex;
    align-items: center;
    gap: var(--mm-space-2);
    padding-inline-end: var(--mm-space-4);
  }

  :where(.mm-select__button) {
    display: flex;
    flex: 1;
    min-width: 0;
  }

  :where(.mm-select__chosen) {
    display: flex;
    flex: 1;
    align-items: center;
    gap: var(--mm-space-2);
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
  }

  :where(.mm-select__control)::picker-icon {
    content: "";
    flex-shrink: 0;
    box-sizing: border-box;
    width: 0.5rem;
    height: 0.5rem;
    border-right: 2px solid currentColor;
    border-bottom: 2px solid currentColor;
    color: var(--mm-text-muted);
    transform: translateY(-25%) rotate(45deg);
    transition: transform var(--mm-duration-base) var(--mm-ease-out);
  }

  :where(.mm-select__control:open)::picker-icon {
    transform: translateY(25%) rotate(-135deg);
  }

  /* The browser places the list, makes it at least as wide as the box and
     opens it upwards when there is no room below */
  :where(.mm-select__control)::picker(select) {
    margin-block: var(--mm-space-1);
    padding: var(--mm-space-1);
    border: var(--mm-border-width) solid var(--mm-border);
    border-radius: var(--mm-radius-md);
    background-color: var(--mm-surface);
    color: var(--mm-text);
    box-shadow: var(--mm-shadow-overlay);
    transition:
      opacity var(--mm-duration-base) var(--mm-ease-out),
      transform var(--mm-duration-base) var(--mm-ease-out);
  }

  /* The list fades in and slides down a little, as the Accordion's panel
     opens. Closing is instant */
  @starting-style {
    :where(.mm-select__control)::picker(select) {
      opacity: 0;
      transform: translateY(calc(-1 * var(--mm-motion-distance)));
    }
  }

  /* Reduced motion: the chevron turns without a transition */
  @media (prefers-reduced-motion: reduce) {
    :where(.mm-select__control)::picker-icon {
      transition: none;
    }
  }
}
</style>
