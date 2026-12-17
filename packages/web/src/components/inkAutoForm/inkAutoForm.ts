import type { PropType } from "vue";
import { TextDocument } from "vscode-languageserver-textdocument";
import type { LanguageService } from "vscode-json-languageservice";
import { validateDocument, type ValidationState } from "../jsonSchemaService";
import { makeStringProp, makeObjectProp } from "../../utils/vue-props";

export type FieldLayout = "inline" | "col" | "row";

export interface JSONSchema {
  type: "object";
  properties: Record<string, JSONSchemaProperty>;
  required?: string[];
  $defs?: Record<string, JSONSchemaProperty>;
  [key: string]: unknown;
}

export interface JSONSchemaProperty {
  type?:
    | "string"
    | "number"
    | "integer"
    | "boolean"
    | "object"
    | "array"
    | "null"
    | Array<"string" | "number" | "integer" | "boolean" | "object" | "array" | "null">;
  $ref?: string;
  anyOf?: JSONSchemaProperty[];
  properties?: Record<string, JSONSchemaProperty>;
  required?: string[];
  items?: JSONSchemaProperty;
  title?: string;
  description?: string;
  default?: unknown;
  enum?: unknown[];
  format?: "date" | "time" | "datetime" | "date-time" | "password";
  maxLength?: number;
  minimum?: number;
  maximum?: number;
  pattern?: string;
  [key: string]: unknown;
}

export const inkAutoFormProps = {
  schema: {
    type: Object as PropType<JSONSchema>,
    required: true,
  },
  formData: makeObjectProp<Record<string, unknown>>({}),
  layout: makeStringProp<FieldLayout>("col"),
  embedded: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
} as const;

export function resolveFormSchema(
  property: JSONSchemaProperty,
  root: JSONSchema,
  visited: ReadonlySet<string> = new Set(),
): JSONSchemaProperty | null {
  if (typeof property.$ref !== "undefined" && typeof property.$ref !== "string") return null;
  if (property.$ref) {
    const prefix = "#/$defs/";
    if (!property.$ref.startsWith(prefix) || visited.has(property.$ref)) return null;
    const name = property.$ref.slice(prefix.length).replace(/~1/g, "/").replace(/~0/g, "~");
    const target = root.$defs?.[name];
    return target && typeof target === "object" && !Array.isArray(target)
      ? resolveFormSchema(target, root, new Set([...visited, property.$ref]))
      : null;
  }
  if (property.anyOf) {
    if (
      !Array.isArray(property.anyOf) ||
      property.anyOf.some(
        (branch) => !branch || typeof branch !== "object" || Array.isArray(branch),
      )
    )
      return null;
    const editable = property.anyOf.find(
      (branch) => branch.type === "string" && branch.const === undefined,
    );
    if (
      editable &&
      property.anyOf.length === 2 &&
      property.anyOf.some((branch) => branch.const === "")
    ) {
      return {
        ...editable,
        title: property.title ?? editable.title,
        default: property.default ?? editable.default,
      };
    }
    const nonNull = property.anyOf.filter((branch) => branch.type !== "null");
    if (!nonNull[0] || nonNull.length !== 1 || property.anyOf.length === 1) return null;
    const resolved = resolveFormSchema(nonNull[0], root, visited);
    return resolved
      ? { ...resolved, title: property.title ?? resolved.title, nullable: true }
      : null;
  }
  if (Array.isArray(property.type)) {
    const nonNull = property.type.filter((type) => type !== "null");
    return nonNull.length === 1 && nonNull.length !== property.type.length
      ? { ...property, type: nonNull[0], nullable: true }
      : null;
  }
  return property;
}

export function canRenderJsonSchema(schema: unknown): schema is JSONSchema {
  if (!schema || typeof schema !== "object") return false;
  const root = schema as JSONSchema;
  if (
    root.type !== "object" ||
    !root.properties ||
    typeof root.properties !== "object" ||
    Array.isArray(root.properties)
  )
    return false;
  if (Object.keys(root.properties).length === 0) return false;
  const unsupported = (node: JSONSchema | JSONSchemaProperty) =>
    ["oneOf", "allOf", "if", "then", "else", "patternProperties"].some((key) => key in node);
  function supported(raw: unknown, depth: number): boolean {
    if (depth > 16 || !raw || typeof raw !== "object" || Array.isArray(raw)) return false;
    const property = resolveFormSchema(raw as JSONSchemaProperty, root);
    if (!property || unsupported(property)) return false;
    if (property.type === "object")
      return (
        !!property.properties &&
        !Array.isArray(property.properties) &&
        Object.values(property.properties).every((child) => supported(child, depth + 1))
      );
    if (property.type === "array") return !!property.items && supported(property.items, depth + 1);
    return ["string", "number", "integer", "boolean"].includes(String(property.type));
  }
  return (
    !unsupported(root) && Object.values(root.properties).every((property) => supported(property, 0))
  );
}

export function initialFormValue(raw: JSONSchemaProperty, root: JSONSchema): unknown {
  const property = resolveFormSchema(raw, root);
  if (!property) return undefined;
  if (property.default !== undefined) return property.default;
  if (property.type === "object")
    return Object.fromEntries(
      Object.entries(property.properties ?? {})
        .map(([key, child]) => [key, initialFormValue(child, root)])
        .filter(([, value]) => value !== undefined),
    );
  if (property.type === "array") return [];
  if (property.type === "boolean") return false;
  if (property.type === "string") return "";
  return undefined;
}

export function schemaFieldLabel(key: string): string {
  const words = key
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .replace(/[_-]+/g, " ")
    .split(/\s+/)
    .filter(Boolean)
    .map((word) =>
      ["ai", "api", "http", "id", "llm", "url"].includes(word.toLowerCase())
        ? word.toUpperCase()
        : word,
    );
  if (!words.length) return key;
  return words.join(" ").replace(/^./, (letter) => letter.toUpperCase());
}

export const inkAutoFormEmits = {
  validation: (_result: FormValidation) => true,
  error: (_error: unknown) => true,
  "update:formData": (_value: Record<string, unknown>) => true,
} as const;

type Field =
  | { kind: "switch" | "textarea" }
  | { kind: "select"; options: { label: string; value: string | number }[] }
  | { kind: "picker"; type: "date" | "time" | "datetime" }
  | { kind: "input"; nativeType?: "password"; inputmode?: "numeric" | "decimal" };

export function fieldFor({ type, enum: choices, format, maxLength }: JSONSchemaProperty): Field {
  if (type === "boolean") return { kind: "switch" };
  if (type === "number" || type === "integer")
    return { kind: "input", inputmode: type === "integer" ? "numeric" : "decimal" };
  if (type === "string") {
    const options = choices?.filter((v) => typeof v === "string" || typeof v === "number");
    if (options?.length)
      return { kind: "select", options: options.map((value) => ({ label: String(value), value })) };
    if (format === "password") return { kind: "input", nativeType: "password" };
    if (format === "date" || format === "time" || format === "date-time" || format === "datetime")
      return { kind: "picker", type: format === "date-time" ? "datetime" : format };
    if (maxLength && maxLength > 100) return { kind: "textarea" };
  }
  return { kind: "input" };
}

export type FormValidation = ValidationState & {
  errors: Record<string, string[]>;
  rootErrors: string[];
};

export async function validateFormData(
  formData: Record<string, unknown>,
  service: LanguageService,
): Promise<FormValidation> {
  const doc = TextDocument.create(
    "autoform://form-data.json",
    "json",
    0,
    JSON.stringify(formData, null, 2),
  );
  const { json, diagnostics, state } = await validateDocument(service, doc);
  const errors: Record<string, string[]> = Object.create(null);
  const rootErrors: string[] = [];
  for (const diagnostic of diagnostics) {
    let node = json.getNodeFromOffset(doc.offsetAt(diagnostic.range.start));
    while (node?.parent && node.parent !== json.root) node = node.parent;
    if (node?.type === "property") (errors[node.keyNode.value] ??= []).push(diagnostic.message);
    else rootErrors.push(diagnostic.message);
  }
  return { ...state, errors, rootErrors };
}

export function parseFieldDate(value: unknown, format?: string): Date | null {
  if (typeof value !== "string" || !value) return null;
  if (format === "date") {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
    if (!match) return null;
    const date = new Date(0);
    date.setFullYear(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    date.setHours(0, 0, 0, 0);
    return date.getFullYear() === Number(match[1]) &&
      date.getMonth() === Number(match[2]) - 1 &&
      date.getDate() === Number(match[3])
      ? date
      : null;
  }
  const date = new Date(format === "time" ? `1970-01-01T${value}` : value);
  return Number.isFinite(date.getTime()) ? date : null;
}
export function serializeFieldDate(value: Date, format?: string): string {
  if (format === "date")
    return `${String(value.getFullYear()).padStart(4, "0")}-${String(value.getMonth() + 1).padStart(2, "0")}-${String(value.getDate()).padStart(2, "0")}`;
  if (format === "time") return value.toISOString().slice(11);
  return value.toISOString();
}
