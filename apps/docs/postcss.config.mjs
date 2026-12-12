// Keeps VitePress's own styles (vp-doc.css, base.css) away from anything
// inside a .vp-raw wrapper, so component demos look as they do in an app.
// https://vitepress.dev/guide/markdown#raw
import { postcssIsolateStyles } from "vitepress";

export default {
  plugins: [postcssIsolateStyles()],
};
