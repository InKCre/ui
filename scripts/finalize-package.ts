import {
  copyFileSync,
  globSync,
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, resolve } from "node:path";
import { repositoryRoot, resolveWebPackageRoot } from "./lib/ui-package.js";
import { verifyLogoInputs, verifyLogoPack } from "./lib/logo-pack.js";

const packageRoot = resolveWebPackageRoot();
const distRoot = resolve(packageRoot, "dist");
const declarationPath = resolve(distRoot, "index.d.ts");
const globalTypesPath = resolve(distRoot, "components.d.ts");
const reference = '/// <reference path="./components.d.ts" />\n';

// Preserve the published declaration names used by consumers importing .vue modules.
for (const file of globSync("**/*.vue.d.vue.ts", { cwd: distRoot })) {
  renameSync(resolve(distRoot, file), resolve(distRoot, file.replace(/\.d\.vue\.ts$/, ".d.ts")));
}

copyFileSync(resolve(packageRoot, "src/components.d.ts"), globalTypesPath);

// Styles belong to the Vite entry and are resolved while bundling the JavaScript.
const declaration = readFileSync(declarationPath, "utf8").replace(
  /^import "(?:\.\.\/styles\/index\.scss|virtual:uno\.css)";\r?\n/gm,
  "",
);
const finalized = declaration.startsWith(reference) ? declaration : reference + declaration;
writeFileSync(declarationPath, finalized, "utf8");

const logoSource = resolve(repositoryRoot, "assets/logo");
verifyLogoInputs(logoSource);
const { files } = verifyLogoPack(logoSource);
const assetsTarget = resolve(packageRoot, "assets");
rmSync(assetsTarget, { recursive: true, force: true });
mkdirSync(assetsTarget, { recursive: true });
for (const file of files) {
  const destination = resolve(assetsTarget, "logo", file);
  mkdirSync(dirname(destination), { recursive: true });
  copyFileSync(resolve(logoSource, file), destination);
}

process.stdout.write("Finalized package declarations, global components, and logo assets.\n");
