import { toValue, type MaybeRefOrGetter } from "vue";

export type RovingOrientation = "horizontal" | "vertical";

export interface RovingFocusOptions {
  /**
   * Selects the items inside the container, in DOM order. Leave out the
   * items that arrow keys should skip, e.g. `[role="tab"]:not(:disabled)`.
   */
  itemSelector: string;
  /**
   * Horizontal uses Left/Right, vertical uses Up/Down. The other pair is
   * left alone, so it keeps scrolling the page.
   */
  orientation?: MaybeRefOrGetter<RovingOrientation>;
  /** Whether focus wraps from the last item to the first and back. */
  loop?: MaybeRefOrGetter<boolean>;
  /** Called after an item receives focus, e.g. to select a tab. */
  onFocusItem?: (item: HTMLElement) => void;
}

/**
 * Arrow-key focus for a group of items, such as tabs or menu items.
 * Bind the returned `onKeydown` on the container that holds them.
 *
 * Only focus moves here. Which item has `tabindex="0"` is up to the
 * component, since that depends on its state (the selected tab, say).
 */
export function useRovingFocus(options: RovingFocusOptions) {
  function onKeydown(event: KeyboardEvent) {
    // Leave shortcuts such as Alt+Left (browser back) to the browser
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
      return;
    }

    // The handler sits on the container, so currentTarget is the container.
    // Items are read now, not registered, so the order always matches the DOM.
    const container = event.currentTarget as HTMLElement;
    const items = Array.from(
      container.querySelectorAll<HTMLElement>(options.itemSelector),
    );
    const current = items.findIndex((item) =>
      item.contains(event.target as Node),
    );
    if (current === -1) return;

    const vertical = toValue(options.orientation) === "vertical";
    const prevKey = vertical ? "ArrowUp" : "ArrowLeft";
    const nextKey = vertical ? "ArrowDown" : "ArrowRight";
    const loop = toValue(options.loop) ?? true;
    const last = items.length - 1;

    let target: number;
    switch (event.key) {
      case prevKey:
        target = current > 0 ? current - 1 : loop ? last : current;
        break;
      case nextKey:
        target = current < last ? current + 1 : loop ? 0 : current;
        break;
      case "Home":
        target = 0;
        break;
      case "End":
        target = last;
        break;
      default:
        return;
    }

    // Handled: stop arrows and Home/End from also scrolling the page
    event.preventDefault();

    const item = items[target];
    if (!item || target === current) return;
    item.focus();
    options.onFocusItem?.(item);
  }

  return { onKeydown };
}
