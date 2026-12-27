import { inject, type InjectionKey, type Ref } from "vue";

/** State that RadioGroup shares with its radios. */
export interface RadioGroupContext {
  /** The value of the chosen radio, or undefined while none is chosen.
   * Read-only: use select(). */
  value: Readonly<Ref<string | undefined>>;
  /** Shared by every radio: the browser groups radios by name. */
  name: Readonly<Ref<string>>;
  required: Readonly<Ref<boolean>>;
  disabled: Readonly<Ref<boolean>>;
  select: (value: string) => void;
}

export const RadioGroupKey: InjectionKey<RadioGroupContext> =
  Symbol("MinimlRadioGroup");

/** Injects the group state, with a clear error outside RadioGroup. */
export function useRadioGroupContext(): RadioGroupContext {
  const context = inject(RadioGroupKey, null);
  if (!context) {
    throw new Error("<Radio> must be used inside <RadioGroup>.");
  }
  return context;
}
