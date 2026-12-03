import {
  insertCompletionText,
  pickedCompletion,
  snippet,
  type Completion,
  type CompletionResult,
} from "@codemirror/autocomplete";
import type {
  CompletionItem,
  CompletionItemKind,
  InsertTextFormat,
} from "vscode-json-languageservice";
import type { TextDocument } from "vscode-languageserver-textdocument";

const PROPERTY: typeof CompletionItemKind.Property = 10;
const SNIPPET: typeof InsertTextFormat.Snippet = 2;

function snippetInsertion(text: string) {
  let hasFields = false;
  // VS Code escapes literal JSON before adding numeric fields. CodeMirror escapes braces.
  const template = text.replace(
    /\\([\\$}])|\$(\d+)|\$\{(\d+)(?::((?:\\.|[^\\}])*))?\}|[{}]/g,
    (token, escaped, shortField, longField, defaultText = "") => {
      const field = shortField ?? longField;
      if (field === undefined) return (escaped ?? token).replace(/[{}]/g, "\\$&");

      const value = defaultText.replace(/\\([\\$}])/g, "$1");
      // CodeMirror's numbered fields only support single-line defaults without braces.
      if (/[{}\r\n]/.test(value)) return value.replace(/[{}]/g, "\\$&");
      hasFields = true;
      if (field === "0") return "${}" + value;
      return "${" + field + (value ? ":" + value : "") + "}";
    },
  );
  return hasFields ? snippet(template) : template.replace(/\\([{}])/g, "$1");
}

function completionOption(item: CompletionItem, suffixLength: number): Completion {
  const label = item.filterText ?? item.label;
  const text = item.textEdit?.newText ?? item.insertText ?? item.label;
  const insertion = item.insertTextFormat === SNIPPET ? snippetInsertion(text) : text;
  return {
    label,
    displayLabel: label === item.label ? undefined : item.label,
    detail: item.detail,
    type: item.kind === PROPERTY ? "property" : "value",
    apply(view, completion, from, to) {
      const end = to + suffixLength;
      if (typeof insertion === "function") {
        insertion(view, completion, from, end);
      } else {
        view.dispatch({
          ...insertCompletionText(view.state, insertion, from, end),
          annotations: pickedCompletion.of(completion),
        });
      }
    },
  };
}

export function jsonSchemaCompletion(
  document: TextDocument,
  position: number,
  items: CompletionItem[],
): CompletionResult | null {
  if (!items.length) return null;
  // The JSON language service gives every option the same replacement range.
  const edit = items[0].textEdit;
  const range = edit && "range" in edit ? edit.range : undefined;
  const from = range ? document.offsetAt(range.start) : position;
  const end = range ? document.offsetAt(range.end) : position;
  // CodeMirror filters by the text before the cursor. Applying also replaces the token's suffix.
  return { from, options: items.map((item) => completionOption(item, end - position)) };
}
