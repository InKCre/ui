import { existsSync, readFileSync } from "node:fs";
import { relative } from "node:path";
import { metadataFiles } from "./build-package-metadata.js";
import { buildTokens } from "./build-tokens.js";
import { repositoryRoot } from "./lib/ui-package.js";

for (const [path, content] of [...metadataFiles, ...(await buildTokens())]) {
  if (!existsSync(path) || readFileSync(path, "utf8") !== content) {
    console.error(`Stale or missing generated file: ${relative(repositoryRoot, path)}`);
    process.exitCode = 1;
  }
}
