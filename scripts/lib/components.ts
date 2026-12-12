import { accessSync } from "node:fs";
import { resolve } from "node:path";
import catalog from "../../packages/web/catalog.json" with { type: "json" };
import { resolveWebPackageRoot } from "./ui-package.js";

const root = resolveWebPackageRoot();
export const components = Object.entries(catalog.components)
  .map(([name, guide]) => {
    if (!/^Ink[A-Z][A-Za-z0-9]+$/.test(name)) throw new Error(`Invalid public component: ${name}`);
    const source = "i" + name.slice(1);
    for (const extension of ["vue", "ts"])
      accessSync(resolve(root, "src/components", source, `${source}.${extension}`));
    return { ...guide, name, source };
  })
  .sort((left, right) => left.name.localeCompare(right.name));
