import { inject, type InjectionKey, type Ref } from "vue";

/** State that FieldRoot shares with its parts. */
export interface FieldContext {
  controlId: string;
  descriptionId: string;
  errorId: string;
  /**
   * The error message to show: FieldRoot's `error`, or else the
   * browser's message once a submit has found the control invalid.
   * Empty when the field has no error.
   */
  message: Readonly<Ref<string>>;
  /** The hidden word before the message, for screen readers. */
  errorPrefix: Readonly<Ref<string>>;
  /** Whether a FieldDescription / FieldError is mounted, so the
   * control only points aria-describedby at ids that exist. */
  hasDescription: Readonly<Ref<boolean>>;
  hasError: Readonly<Ref<boolean>>;
  setHasDescription: (value: boolean) => void;
  setHasError: (value: boolean) => void;
  /** Stores the browser's validation message; empty when valid. */
  setNativeMessage: (message: string) => void;
}

export const FieldKey: InjectionKey<FieldContext> = Symbol("MinimlField");

/** Injects the field state, with a clear error outside FieldRoot. */
export function useFieldContext(part: string): FieldContext {
  const context = inject(FieldKey, null);
  if (!context) {
    throw new Error(`<${part}> must be used inside <FieldRoot>.`);
  }
  return context;
}
