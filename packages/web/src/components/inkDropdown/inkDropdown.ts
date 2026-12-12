import type { PropType } from "vue";
import { makeStringProp, makeBooleanProp } from "../../utils/vue-props";
import { formControlCommonProps } from "../inkForm/inkForm";

export interface DropdownOption {
  label: string;
  value: string | number;
  description?: string;
  [key: string]: unknown;
}

export type DropdownOptionsSource = DropdownOption[];

export const inkDropdownProps = {
  ...formControlCommonProps,
  options: {
    type: Array as PropType<DropdownOption[]>,
  },
  refresher: {
    type: Function as PropType<() => Promise<DropdownOption[]>>,
  },
  modelValue: {
    type: [String, Number] as PropType<DropdownOption["value"] | undefined | null>,
    default: "",
  },
  placeholder: makeStringProp("Select an option"),
  displayAs: makeStringProp<"box">("box"),
  enableStepping: makeBooleanProp(false),
} as const;

export const inkDropdownEmits = {
  "update:modelValue": (_value: DropdownOption["value"]) => true,
  error: (_error: unknown) => true,
  change: (_value: DropdownOption["value"]) => true,
  "update:options": (_options: DropdownOption[]) => true,
} as const;
