import { makeStringProp } from "../../utils/vue-props";

type TooltipPosition = "top" | "bottom" | "left" | "right";

export const inkTooltipProps = {
  content: makeStringProp(""),
  position: makeStringProp<TooltipPosition>("top"),
} as const;

export const inkTooltipEmits = {} as const;
