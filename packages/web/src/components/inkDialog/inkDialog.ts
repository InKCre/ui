import { makeStringProp, makeBooleanProp } from "../../utils/vue-props";
import type { PropType } from "vue";

export type DialogPosition =
  | "center"
  | "left"
  | "right"
  | "bottom"
  | "top"
  | [number, number, number, number];

export const inkDialogProps = {
  modelValue: {
    type: [Boolean, Promise] as PropType<boolean | Promise<boolean>>,
    default: false,
  },
  position: {
    type: [String, Array] as PropType<DialogPosition>,
    default: "center",
  },
  isLoading: makeBooleanProp(false),
  closeOnScrim: makeBooleanProp(true),
  title: makeStringProp(""),
  subtitle: makeStringProp(""),
  cancelText: makeStringProp(""),
  confirmText: makeStringProp(""),
  showCancel: makeBooleanProp(true),
  showConfirm: makeBooleanProp(true),
} as const;

export const inkDialogEmits = {
  "update:modelValue": (value: boolean) => typeof value === "boolean",
  error: (_error: unknown) => true,
  cancel: () => true,
  confirm: () => true,
} as const;
