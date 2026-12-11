import { makeStringProp, makeBooleanProp } from "../../utils/vue-props";
import { formControlCommonProps } from "../inkForm/inkForm";

export const inkTextareaProps = {
  ...formControlCommonProps,
  value: makeStringProp(""),
  mono: makeBooleanProp(false),
  placeholder: makeStringProp(""),
  rows: {
    type: Number,
    default: 5,
  },
} as const;

export const inkTextareaEmits = {
  "update:value": (_value: string) => true,
} as const;
