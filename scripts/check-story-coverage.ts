import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { listFiles, readComponentManifest, resolveWebPackageRoot } from "./lib/ui-package.js";

const packageRoot = resolveWebPackageRoot();
const storiesRoot = resolve(packageRoot, "stories");
const components = readComponentManifest(packageRoot);
const files = new Set(listFiles(storiesRoot).filter((path) => /\.story\.(vue|md)$/.test(path)));
const errors: string[] = [];
for (const { name, category, source } of components) {
  const base = resolve(storiesRoot, category, source + ".story");
  const storyPath = base + ".vue";
  if (!files.delete(base + ".md")) errors.push("Missing story documentation: " + base + ".md");
  if (!files.delete(storyPath)) {
    errors.push(`Missing story for ${name}: ${storyPath}`);
    continue;
  }
  const story = readFileSync(storyPath, "utf8");
  const expectedCategory = category.charAt(0).toUpperCase() + category.slice(1);
  if (!story.includes(`title="${expectedCategory}/`))
    errors.push(`${name} story must use the ${expectedCategory} category`);
  if (!/<Variant\b/.test(story)) errors.push(`${name} story has no variants`);
}
for (const file of files)
  errors.push(`Story file is not declared by component-manifest.json: ${file}`);

if (errors.length > 0) {
  process.stderr.write(`${errors.join("\n")}\n`);
  process.exit(1);
}

process.stdout.write(`Story coverage is complete for ${components.length} public components.\n`);
