import { makeBooleanProp } from "../../utils/vue-props";

export const inkScrimProps = {
  closeOnScrim: makeBooleanProp(true),
  closeOnEscape: makeBooleanProp(true),
  showCloseButton: makeBooleanProp(false),
} as const;

export const inkScrimEmits = {
  "scrim-click": () => true,
  close: () => true,
  "update:open": (_value: boolean) => true,
} as const;
