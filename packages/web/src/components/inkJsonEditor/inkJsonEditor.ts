import { makeStringProp, makeNumberProp, makeObjectProp } from "../../utils/vue-props";
import { formControlCommonProps } from "../inkForm/inkForm";

import type { JsonEditorValidation } from "../jsonSchemaService";
import type { JSONSchema } from "vscode-json-languageservice";

export const inkJsonEditorProps = {
  ...formControlCommonProps,
  modelValue: makeStringProp(""),
  placeholder: makeStringProp(""),
  rows: makeNumberProp(5),
  schema: makeObjectProp<JSONSchema>(),
  schemaUri: makeStringProp("inkcre://schema.json"),
} as const;

export const inkJsonEditorEmits = {
  validation: (_result: JsonEditorValidation) => true,
  error: (_error: unknown) => true,
  "update:modelValue": (_value: string) => true,
} as const;
