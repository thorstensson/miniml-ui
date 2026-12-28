// Build-time data loader: reads the miniml-ui components with
// vue-component-meta and hands their documented API to the docs pages.
// Runs only in Node, at dev and build time; the result is inlined as JSON.
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineLoader } from "vitepress";
import { createChecker } from "vue-component-meta";

const ui = fileURLToPath(new URL("../../../packages/ui/", import.meta.url));

/** Components shown in the docs: name -> file in packages/ui/src/components. */
const components: Record<string, string> = {
  Button: "button/MinimlButton.vue",
  DialogRoot: "dialog/DialogRoot.vue",
  DialogTrigger: "dialog/DialogTrigger.vue",
  DialogContent: "dialog/DialogContent.vue",
  DialogTitle: "dialog/DialogTitle.vue",
  DialogDescription: "dialog/DialogDescription.vue",
  DialogClose: "dialog/DialogClose.vue",
  TabsRoot: "tabs/TabsRoot.vue",
  TabsList: "tabs/TabsList.vue",
  TabsTrigger: "tabs/TabsTrigger.vue",
  TabsContent: "tabs/TabsContent.vue",
  NavbarRoot: "navbar/NavbarRoot.vue",
  NavbarBrand: "navbar/NavbarBrand.vue",
  NavbarToggle: "navbar/NavbarToggle.vue",
  NavbarList: "navbar/NavbarList.vue",
  NavbarLink: "navbar/NavbarLink.vue",
  AccordionRoot: "accordion/AccordionRoot.vue",
  AccordionItem: "accordion/AccordionItem.vue",
  AccordionTrigger: "accordion/AccordionTrigger.vue",
  AccordionContent: "accordion/AccordionContent.vue",
  Checkbox: "checkbox/Checkbox.vue",
  CheckboxGroup: "checkbox/CheckboxGroup.vue",
  Switch: "switch/Switch.vue",
  RadioGroup: "radio/RadioGroup.vue",
  Radio: "radio/Radio.vue",
  Select: "select/Select.vue",
  SelectOption: "select/SelectOption.vue",
  FieldRoot: "field/FieldRoot.vue",
  FieldLabel: "field/FieldLabel.vue",
  FieldControl: "field/FieldControl.vue",
  FieldDescription: "field/FieldDescription.vue",
  FieldError: "field/FieldError.vue",
};

export interface PropDoc {
  name: string;
  type: string;
  default?: string;
  required: boolean;
  description: string;
}

export interface SlotDoc {
  name: string;
  description: string;
}

export interface ComponentDoc {
  description: string;
  props: PropDoc[];
  slots: SlotDoc[];
}

export type Data = Record<string, ComponentDoc>;

declare const data: Data;
export { data };

// JSDoc text -> HTML: escape it, join wrapped lines, and turn `code`
// into <code>. Every description field in Data is this HTML.
function format(text: string | undefined): string {
  return (text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\s*\n\s*/g, " ")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

export default defineLoader({
  // Relative to this file. A JSDoc edit in packages/ui reloads the page in dev.
  watch: ["../../../packages/ui/src/components/**/*.vue"],
  load(): Data {
    // A new checker on every load: a reused one would serve cached files.
    const checker = createChecker(path.join(ui, "tsconfig.json"));
    const result: Data = {};

    for (const [name, file] of Object.entries(components)) {
      const meta = checker.getComponentMeta(
        path.join(ui, "src/components", file),
      );

      result[name] = {
        description: format(meta.description),
        props: meta.props
          // global: built-in props such as class and key
          .filter((p) => !p.global)
          .map((p) => ({
            name: p.name,
            // Optional props carry "| undefined"; the table shows that elsewhere
            type: p.type.replace(/ \| undefined$/, ""),
            default: p.default,
            required: p.required,
            description: format(p.description),
          })),
        slots: meta.slots.map((s) => ({
          name: s.name,
          description: format(s.description),
        })),
      };
    }

    return result;
  },
});
