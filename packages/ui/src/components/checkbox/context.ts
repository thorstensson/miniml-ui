import { inject, type InjectionKey, type Ref } from "vue";

/** The state of a parent checkbox: checked, unchecked or mixed. */
export type ParentState = boolean | "mixed";

/** What a checkbox in a group tells the group about itself. */
export interface CheckboxEntry {
  /** The id of the checkbox's input, for the parent's aria-controls. */
  id: string;
  disabled: Readonly<Ref<boolean>>;
}

/** State that CheckboxGroup shares with its checkboxes. */
export interface CheckboxGroupContext {
  /** The values of the checked checkboxes. Read-only: use setChecked(). */
  value: Readonly<Ref<string[]>>;
  name: Readonly<Ref<string | undefined>>;
  disabled: Readonly<Ref<boolean>>;
  /** The state the parent checkbox shows, from `allValues`. */
  parentState: Readonly<Ref<ParentState>>;
  /** Input ids of the checkboxes the parent controls. */
  controlledIds: Readonly<Ref<string[]>>;
  setChecked: (value: string, checked: boolean) => void;
  /** What a click on the parent does: checks or unchecks all. */
  toggleAll: () => void;
  /** Adds a checkbox to the group; returns a function that removes it. */
  register: (value: string, entry: CheckboxEntry) => () => void;
}

export const CheckboxGroupKey: InjectionKey<CheckboxGroupContext> = Symbol(
  "MinimlCheckboxGroup",
);

/** Injects the group state, or null for a checkbox outside a group. */
export function useCheckboxGroupContext(): CheckboxGroupContext | null {
  return inject(CheckboxGroupKey, null);
}
