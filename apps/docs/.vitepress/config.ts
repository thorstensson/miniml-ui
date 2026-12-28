import { defineConfig } from "vitepress";

export default defineConfig({
  title: "miniml-ui",
  description:
    "A minimal, zero-dependency Vue 3 component library built on the Nord palette.",
  themeConfig: {
    // From apps/docs/public/. A plain path gets alt="": the site title next
    // to it names the link
    logo: "/miniml-ui.svg",
    nav: [{ text: "Components", link: "/components/button" }],
    sidebar: [
      {
        text: "Components",
        items: [
          { text: "Button", link: "/components/button" },
          { text: "Dialog", link: "/components/dialog" },
          { text: "Tabs", link: "/components/tabs" },
          { text: "Navbar", link: "/components/navbar" },
          { text: "Accordion", link: "/components/accordion" },
          { text: "Checkbox", link: "/components/checkbox" },
          { text: "Switch", link: "/components/switch" },
          { text: "Radio Group", link: "/components/radio-group" },
          { text: "Select", link: "/components/select" },
          { text: "Field", link: "/components/field" },
        ],
      },
    ],
  },
});
