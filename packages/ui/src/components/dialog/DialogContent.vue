<script lang="ts">
/**
 * The dialog panel. Renders a native `<dialog>` opened with
 * `showModal()`: it sits above the page, the page behind becomes inert,
 * and focus moves into the dialog and returns to the trigger on close.
 * Escape closes it. A click outside closes it too, unless DialogRoot
 * has `alert`, in browsers that support the `closedby` attribute.
 */
export default {};
</script>

<script setup lang="ts">
import { onMounted, useTemplateRef, watch } from "vue";
import { useDialogContext } from "./context";

defineOptions({ name: "MinimlDialogContent" });

defineSlots<{
  /** The dialog's content: title, description, body and actions. */
  default(): unknown;
}>();

const dialog = useDialogContext("DialogContent");
const el = useTemplateRef<HTMLDialogElement>("dialog-el");

// The native element follows v-model:open. showModal() gives the top
// layer, the backdrop, an inert page and focus handling for free.
function sync(open: boolean) {
  const node = el.value;
  if (!node) return;
  if (open && !node.open) node.showModal();
  else if (!open && node.open) node.close();
}

onMounted(() => sync(dialog.open.value));
watch(dialog.open, sync);

// The browser can close the dialog itself (Escape, light dismiss, a
// form with method="dialog"). Report that back so v-model stays true.
function onClose() {
  if (dialog.open.value) dialog.close();
}
</script>

<template>
  <dialog
    ref="dialog-el"
    class="mm-dialog"
    :role="dialog.alert.value ? 'alertdialog' : undefined"
    :closedby="dialog.alert.value ? 'closerequest' : 'any'"
    :aria-labelledby="dialog.hasTitle.value ? dialog.titleId : undefined"
    :aria-describedby="
      dialog.hasDescription.value ? dialog.descriptionId : undefined
    "
    @close="onClose"
  >
    <slot />
  </dialog>
</template>

<style>
/*
 * Closed state. The UA stylesheet hides a closed dialog with
 * display: none; transitioning display and overlay (allow-discrete)
 * keeps it visible and in the top layer until the exit transition ends.
 */
:where(.mm-dialog) {
  box-sizing: border-box;
  /* The UA centres a modal dialog with margin: auto. Set it here too, so
     a global reset such as Tailwind's Preflight (margin: 0) can't undo it */
  margin: auto;
  width: min(32rem, 100% - 2 * var(--mm-space-4));
  max-height: calc(100dvh - 2 * var(--mm-space-4));
  padding: var(--mm-space-5);
  border: var(--mm-border-width) solid var(--mm-border);
  border-radius: var(--mm-radius-md);
  background-color: var(--mm-surface);
  color: var(--mm-text);
  font-family: var(--mm-font-sans);
  overflow: auto;
  overscroll-behavior: contain;
  opacity: 0;
  transform: translateY(var(--mm-motion-distance));
  /* Without allow-discrete support the whole declaration below is
     dropped, so this one keeps opacity and transform animating */
  transition:
    opacity var(--mm-duration-base) var(--mm-ease-out),
    transform var(--mm-duration-base) var(--mm-ease-out);
  transition:
    opacity var(--mm-duration-base) var(--mm-ease-out),
    transform var(--mm-duration-base) var(--mm-ease-out),
    overlay var(--mm-duration-base) var(--mm-ease-out) allow-discrete,
    display var(--mm-duration-base) var(--mm-ease-out) allow-discrete;
}

/* Open state. [open] rather than :open, which is newer */
:where(.mm-dialog[open]) {
  opacity: 1;
  transform: none;
}

/* Entry starts from here. Must come after the open rule */
@starting-style {
  :where(.mm-dialog[open]) {
    opacity: 0;
    transform: translateY(var(--mm-motion-distance));
  }
}

/*
 * Backdrop. Dims the page by washing it towards the background color.
 * ::backdrop only sees the tokens where it inherits from the dialog
 * (Chrome 122, Firefox 120, Safari 17.4); older browsers show no dim.
 */
:where(.mm-dialog)::backdrop {
  background-color: transparent;
  transition: background-color var(--mm-duration-base) var(--mm-ease-out);
  transition:
    background-color var(--mm-duration-base) var(--mm-ease-out),
    overlay var(--mm-duration-base) var(--mm-ease-out) allow-discrete,
    display var(--mm-duration-base) var(--mm-ease-out) allow-discrete;
}

:where(.mm-dialog[open])::backdrop {
  background-color: color-mix(in oklab, var(--mm-bg) 75%, transparent);
}

@starting-style {
  :where(.mm-dialog[open])::backdrop {
    background-color: transparent;
  }
}
</style>
