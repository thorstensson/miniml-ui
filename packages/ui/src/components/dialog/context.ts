import { inject, type InjectionKey, type Ref } from "vue";

/** State that DialogRoot shares with its parts. */
export interface DialogContext {
  /** Whether the dialog is open. Read-only: use show() and close(). */
  open: Readonly<Ref<boolean>>;
  /** Alert dialog: role="alertdialog" and no light dismiss. */
  alert: Readonly<Ref<boolean>>;
  titleId: string;
  descriptionId: string;
  /** Whether a DialogTitle / DialogDescription is mounted, so the
   * dialog only points aria-labelledby / aria-describedby at ids
   * that exist. */
  hasTitle: Readonly<Ref<boolean>>;
  hasDescription: Readonly<Ref<boolean>>;
  setHasTitle: (value: boolean) => void;
  setHasDescription: (value: boolean) => void;
  show: () => void;
  close: () => void;
}

export const DialogKey: InjectionKey<DialogContext> = Symbol("MinimlDialog");

/** Injects the dialog state, with a clear error outside DialogRoot. */
export function useDialogContext(part: string): DialogContext {
  const context = inject(DialogKey, null);
  if (!context) {
    throw new Error(`<${part}> must be used inside <DialogRoot>.`);
  }
  return context;
}
