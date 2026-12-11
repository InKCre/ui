import { makeStringProp, makeBooleanProp } from "../../utils/vue-props";
import { formControlCommonProps } from "../inkForm/inkForm";

export type InkInputType = "default" | "inline";

export const inkInputProps = {
  ...formControlCommonProps,
  modelValue: makeStringProp<string | null>(""),
  nativeType: makeStringProp("text"),
  placeholder: makeStringProp(""),
  type: makeStringProp<InkInputType>("default"),
  showPasswordToggle: makeBooleanProp(true),
} as const;

export const inkInputEmits = {
  confirm: (_value: string) => true,
  cancel: () => true,
  "update:modelValue": (_value: string) => true,
} as const;
