import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

interface PackageManifest {
  name: string;
  version: string;
}

export const repositoryRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");

export function resolveWebPackageRoot(root = repositoryRoot): string {
  const packageRoot = resolve(root, "packages/web");

  if (!existsSync(resolve(packageRoot, "package.json"))) {
    throw new Error(`Cannot find the web package below ${root}`);
  }

  return packageRoot;
}

export function readPackageManifest(packageRoot = resolveWebPackageRoot()): PackageManifest {
  return JSON.parse(readFileSync(resolve(packageRoot, "package.json"), "utf8")) as PackageManifest;
}

export function listFiles(root: string): string[] {
  return readdirSync(root, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) => resolve(entry.parentPath, entry.name))
    .sort();
}

export function relativeFiles(root: string, directory = root): string[] {
  return listFiles(directory)
    .map((path) => relative(root, path).split("\\").join("/"))
    .sort();
}

export function listDesignFiles(root = repositoryRoot): string[] {
  return ["DESIGN.md", ...relativeFiles(root, resolve(root, "docs/design"))];
}

export function writeGenerated(files: Map<string, string>): void {
  for (const [path, content] of files) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  }
}
