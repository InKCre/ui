import { makeStringProp } from "../../utils/vue-props";

export const inkHeaderProps = {
  title: makeStringProp("InKCre"),
  pageTitle: makeStringProp<string | undefined>(undefined),
  logoSrc: makeStringProp(""),
};

export const inkHeaderEmits = {
  "menu-click": () => true,
  "title-click": () => true,
} as const;
