import { inject, type InjectionKey, type Ref } from "vue";
import type { RovingOrientation } from "../../composables/useRovingFocus";

export type TabsOrientation = RovingOrientation;

/** automatic: a tab is selected when it gets focus. manual: on Enter or Space. */
export type TabsActivation = "automatic" | "manual";

/** State that TabsRoot shares with its parts. */
export interface TabsContext {
  /** The selected tab's value. Read-only: use select(). */
  value: Readonly<Ref<string>>;
  orientation: Readonly<Ref<TabsOrientation>>;
  activation: Readonly<Ref<TabsActivation>>;
  /** Ids that tie a trigger and its panel together through ARIA. */
  triggerId: (value: string) => string;
  contentId: (value: string) => string;
  select: (value: string) => void;
}

export const TabsKey: InjectionKey<TabsContext> = Symbol("MinimlTabs");

/** Injects the tabs state, with a clear error outside TabsRoot. */
export function useTabsContext(part: string): TabsContext {
  const context = inject(TabsKey, null);
  if (!context) {
    throw new Error(`<${part}> must be used inside <TabsRoot>.`);
  }
  return context;
}
