import { inject, type InjectionKey, type Ref } from "vue";

/** State that NavbarRoot shares with its parts. */
export interface NavbarContext {
  /** Whether the collapsed panel is open. Read-only: use toggle() and close(). */
  open: Readonly<Ref<boolean>>;
  /** Ids that tie the toggle and the list together through ARIA. */
  toggleId: string;
  listId: string;
  toggle: () => void;
  close: () => void;
}

export const NavbarKey: InjectionKey<NavbarContext> = Symbol("MinimlNavbar");

/** Injects the navbar state, with a clear error outside NavbarRoot. */
export function useNavbarContext(part: string): NavbarContext {
  const context = inject(NavbarKey, null);
  if (!context) {
    throw new Error(`<${part}> must be used inside <NavbarRoot>.`);
  }
  return context;
}
