import { makeBooleanProp, makeStringProp } from "../../utils/vue-props";
import type { InjectionKey } from "vue";
import type { FieldLayout } from "../inkField/inkField";

export interface InkFormContext {
  layout: FieldLayout;
}

export const INK_FORM_CONTEXT_KEY: InjectionKey<InkFormContext> = Symbol("ink-form");

export const inkFormProps = {
  layout: makeStringProp<FieldLayout>("col"),
} as const;

export const formControlCommonProps = {
  id: makeStringProp(),
  name: makeStringProp(),
  disabled: makeBooleanProp(false),
  error: makeStringProp(""),
  prop: makeStringProp<undefined | string>(),
  label: makeStringProp<undefined | string>(),
  layout: makeStringProp<FieldLayout | undefined>(),
  editable: makeBooleanProp(true),
  required: makeBooleanProp(false),
} as const;

export const inkFormEmits = {
  submit: (_event: Event) => true,
} as const;
