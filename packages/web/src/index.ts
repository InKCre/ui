import type { App } from "vue";
import type {} from "./components";

import "../styles/index.scss";
import "virtual:uno.css";

import { publicComponents } from "./public-components";

export default {
  install(app: App) {
    for (const [name, component] of Object.entries(publicComponents)) {
      app.component(name, component);
    }
  },
};

export * from "./public-components";
export { version } from "./version";

export { INK_ROUTER_KEY, type InkRouter } from "./router";
export { INK_I18N_KEY, type InkI18n } from "./i18n";
export type { DropdownOption } from "./components/inkDropdown/inkDropdown";
export type { InkTab, InkTabsExpose } from "./components/inkTabs/inkTabs";
export type { JsonEditorValidation } from "./components/jsonSchemaService";
export {
  canRenderJsonSchema,
  type FormValidation,
  type JSONSchema,
  type JSONSchemaProperty,
} from "./components/inkAutoForm/inkAutoForm";
