import { computed, ref, type Ref } from "vue";
import type { FieldContext } from "./context";

/** The native elements a field can hold. */
export type NativeControl =
  | HTMLInputElement
  | HTMLTextAreaElement
  | HTMLSelectElement;

// The first control in the form that the browser would report
function firstInvalid(form: HTMLFormElement) {
  return Array.from(form.elements).find((element) => {
    const control = element as NativeControl;
    return control.willValidate && !control.validity.valid;
  });
}

/**
 * Connects a native control to its field: the ids for
 * `aria-describedby`, and the browser's validation message, shown by
 * FieldError in place of the browser's bubble.
 *
 * Shared by FieldControl and Select. Select also works outside a field:
 * `field` is null there, and the browser's own bubble shows.
 */
export function useFieldControl(
  field: FieldContext | null,
  el: Readonly<Ref<NativeControl | null>>,
) {
  // Set by the first submit that finds the control invalid. Until then no
  // message shows, so nobody sees an error before they have tried.
  const submitted = ref(false);

  const describedBy = computed(() => {
    const ids: string[] = [];
    if (field?.hasDescription.value) {
      ids.push(field.descriptionId);
    }
    if (field?.hasError.value && field.message.value) {
      ids.push(field.errorId);
    }
    return ids.length > 0 ? ids.join(" ") : undefined;
  });

  const ariaInvalid = computed(() =>
    field?.message.value ? ("true" as const) : undefined,
  );

  function recheck() {
    if (field && submitted.value && el.value) {
      field.setNativeMessage(el.value.validationMessage);
    }
  }

  function onInvalid(event: Event) {
    if (!field) return;
    const control = event.target as NativeControl;
    // Cancelling stops the browser's bubble. It also stops the browser
    // from focusing this control, so the first invalid one focuses itself.
    event.preventDefault();
    submitted.value = true;
    field.setNativeMessage(control.validationMessage);
    if (control.form && firstInvalid(control.form) === control) {
      control.focus();
    }
  }

  return { describedBy, ariaInvalid, recheck, onInvalid };
}
