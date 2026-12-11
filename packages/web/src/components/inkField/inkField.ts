import { makeStringProp, makeBooleanProp } from "../../utils/vue-props";

export type FieldLayout = "inline" | "col" | "row";

export const inkFieldProps = {
  for: makeStringProp(),
  error: makeStringProp(""),
  errorId: makeStringProp(),
  label: makeStringProp("Label"),
  layout: makeStringProp<FieldLayout>("col"),
  value: makeStringProp(""),
  editable: makeBooleanProp(true),
  required: makeBooleanProp(false),
} as const;

export const inkFieldEmits = {
  "value-click": () => true,
} as const;
