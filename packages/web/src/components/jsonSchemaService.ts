import { TextDocument } from "vscode-languageserver-textdocument";
import {
  getLanguageService,
  type JSONSchema,
  type ErrorCode,
  type LanguageService,
} from "vscode-json-languageservice";

export function createJsonService(schema?: JSONSchema, uri = "inkcre://schema.json") {
  const service = getLanguageService({
    schemaRequestService: async (uri) => {
      const response = await fetch(uri);
      if (!response.ok) throw new Error(`Unable to load schema ${uri}: HTTP ${response.status}`);
      return response.text();
    },
  });
  service.configure({
    validate: true,
    schemas: schema
      ? [
          {
            uri,
            fileMatch: ["*"],
            schema: JSON.parse(JSON.stringify(schema)),
          },
        ]
      : [],
  });
  return service;
}

export type ValidationState =
  | { status: "valid"; valid: true }
  | { status: "pending" | "invalid" | "error"; valid: false };

export type JsonEditorValidation = ValidationState & { text: string; messages: string[] };

const SCHEMA_RESOLVE_ERROR: ErrorCode.SchemaResolveError = 0x300;

export async function validateDocument(service: LanguageService, doc: TextDocument) {
  const json = service.parseJSONDocument(doc);
  const diagnostics = await service.doValidation(doc, json);
  // The language service may accept comments or trailing commas that JSON.parse rejects.
  if (!diagnostics.length) {
    const text = doc.getText();
    try {
      JSON.parse(text);
    } catch (error) {
      diagnostics.push({
        severity: 1,
        message: error instanceof Error ? error.message : String(error),
        range: { start: doc.positionAt(0), end: doc.positionAt(text.length) },
      });
    }
  }
  const failure = diagnostics.find((issue) => issue.code === SCHEMA_RESOLVE_ERROR);
  const state: ValidationState = diagnostics.length
    ? { status: failure ? "error" : "invalid", valid: false }
    : { status: "valid", valid: true };
  return { json, diagnostics, failure, state };
}
