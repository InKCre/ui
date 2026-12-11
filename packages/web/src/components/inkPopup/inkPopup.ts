import { makeBooleanProp } from "../../utils/vue-props";
import type { PropType } from "vue";

export type PopupPosition =
  | "center"
  | "left"
  | "right"
  | "bottom"
  | "top"
  | [number, number, number, number];

export const inkPopupProps = {
  position: {
    type: [String, Array] as PropType<PopupPosition>,
    default: "center",
  },
  closeOnEscape: makeBooleanProp(true),
  closeOnScrim: makeBooleanProp(true),
  scrim: makeBooleanProp(true),
} as const;

export const inkPopupEmits = {
  "scrim-click": () => true,
} as const;
