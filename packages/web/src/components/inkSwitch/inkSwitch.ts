import type { PropType } from "vue";
import { makeBooleanProp, makeStringProp } from "../../utils/vue-props";

export const inkSwitchProps = {
  modelValue: {
    type: [Boolean, Promise] as PropType<boolean | Promise<boolean>>,
    default: false,
  },
  size: makeStringProp<"xs" | "sm" | "md" | "lg">("md"),
  showLabel: makeBooleanProp(true),
  offText: makeStringProp("OFF"),
  onText: makeStringProp("ON"),
  disabled: makeBooleanProp(false),
  isSwitching: makeBooleanProp(false),
} as const;

export const inkSwitchEmits = {
  error: (_error: unknown) => true,
  "update:modelValue": (_value: boolean) => true,
} as const;
