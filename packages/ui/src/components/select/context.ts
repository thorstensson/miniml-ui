import { inject, type InjectionKey } from "vue";

/** What Select shares with its options. */
export interface SelectContext {
  /** The value chosen when the Select was created, for the HTML a server
   * renders. */
  initialValue: string;
  /** Sets the native select to the `v-model` value again, after an option
   * was added, removed or got another value. */
  sync: () => void;
  /** Copies the chosen option's content into the closed box again. */
  refreshChosen: () => void;
}

export const SelectKey: InjectionKey<SelectContext> = Symbol("MinimlSelect");

/** Injects the select's state, with a clear error outside Select. */
export function useSelectContext(): SelectContext {
  const context = inject(SelectKey, null);
  if (!context) {
    throw new Error("<SelectOption> must be used inside <Select>.");
  }
  return context;
}
