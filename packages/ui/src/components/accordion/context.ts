import { inject, type InjectionKey, type Ref } from "vue";

/** State that AccordionRoot shares with its items. */
export interface AccordionContext {
  /** The values of the open items. Read-only: use toggle(). */
  value: Readonly<Ref<string[]>>;
  /** The level of the heading each AccordionTrigger renders. */
  headingLevel: Readonly<Ref<number>>;
  toggle: (value: string) => void;
}

/** State that AccordionItem shares with its trigger and content. */
export interface AccordionItemContext {
  /** Whether this item is open. Read-only: use toggle(). */
  open: Readonly<Ref<boolean>>;
  disabled: Readonly<Ref<boolean>>;
  /** Ids that tie the trigger and the content together through ARIA. */
  triggerId: string;
  contentId: string;
  toggle: () => void;
}

export const AccordionKey: InjectionKey<AccordionContext> =
  Symbol("MinimlAccordion");

export const AccordionItemKey: InjectionKey<AccordionItemContext> = Symbol(
  "MinimlAccordionItem",
);

/** Injects the accordion state, with a clear error outside AccordionRoot. */
export function useAccordionContext(part: string): AccordionContext {
  const context = inject(AccordionKey, null);
  if (!context) {
    throw new Error(`<${part}> must be used inside <AccordionRoot>.`);
  }
  return context;
}

/** Injects the item state, with a clear error outside AccordionItem. */
export function useAccordionItemContext(part: string): AccordionItemContext {
  const context = inject(AccordionItemKey, null);
  if (!context) {
    throw new Error(`<${part}> must be used inside <AccordionItem>.`);
  }
  return context;
}
