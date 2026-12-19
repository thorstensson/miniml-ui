import { watch } from "vue";
import { inBrowser, useData, type Theme } from "vitepress";
// Without Inter: the docs use Geist (./fonts.css)
import DefaultTheme from "vitepress/theme-without-fonts";
import "miniml-ui/styles.css";
import "./fonts.css";
import PropsTable from "./PropsTable.vue";

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component("PropsTable", PropsTable);
  },
  setup() {
    // miniml-ui follows the OS theme unless <html> has data-theme.
    // Mirror VitePress's dark switch onto it, so the demos always match
    // the docs. setup() also runs during SSR, where there is no document.
    const { isDark } = useData();
    if (inBrowser) {
      watch(
        isDark,
        (dark) => {
          document.documentElement.dataset.theme = dark ? "dark" : "light";
        },
        { immediate: true },
      );
    }
  },
} satisfies Theme;
