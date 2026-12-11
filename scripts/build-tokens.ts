import StyleDictionary from "style-dictionary";
import { readFileSync } from "node:fs";
import { validateTokenSource } from "./lib/token-source.js";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import type {
  Transform,
  TransformedToken,
  Dictionary,
  File as SDFile,
} from "style-dictionary/types";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const REPOSITORY_ROOT = resolve(__dirname, "..");
const DEFAULT_TOKEN_FILE = "tokens/inkcre.tokens.json";

function parseArguments(args: string[]): {
  repositoryRoot: string;
  tokenFile: string;
} {
  const rootIndex = args.indexOf("--root");
  const repositoryRoot = rootIndex >= 0 ? resolve(args[rootIndex + 1] ?? "") : REPOSITORY_ROOT;
  const positional =
    rootIndex >= 0
      ? args.filter((_argument, index) => index !== rootIndex && index !== rootIndex + 1)
      : args;

  if (rootIndex >= 0 && !args[rootIndex + 1]) {
    throw new Error("--root requires a directory");
  }

  return {
    repositoryRoot,
    tokenFile: positional[0] ?? DEFAULT_TOKEN_FILE,
  };
}

function toKebabCase(str: string): string {
  return str
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/[\s_.]+/g, "-")
    .toLowerCase();
}

function tokenPathToScssRef(path: string[]): string {
  if (path.length < 2) {
    console.warn(`Token path too short for reference: ${path.join(".")}`);
    return "";
  }

  const [category, subcategory, ...keys] = path;

  let module = category;
  let mapName = subcategory;

  if (category === "sys") {
    const mode = subcategory;
    const tokenCategory = keys[0];
    const tokenKeys = keys.slice(1);

    if (tokenCategory === "color") {
      return `fn.map-deep-get(sys.$color-${mode}, ${tokenKeys.map((k) => `"${k}"`).join(", ")})`;
    }
    return `fn.map-deep-get(sys.$base, ${[tokenCategory, ...tokenKeys]
      .map((k) => `"${k}"`)
      .join(", ")})`;
  }

  return `fn.map-deep-get(${module}.$${mapName}, ${keys.map((k) => `"${k}"`).join(", ")})`;
}

function parseTokenReference(value: string): string[] | null {
  const match = value.match(/^\{(.+)\}$/);
  if (!match) return null;
  return match[1].split(".");
}

function resolveTokenValue(token: TransformedToken): string {
  const value = token.value;

  const originalValue = token.original?.value || value;

  if (typeof originalValue === "string" && originalValue.startsWith("{")) {
    const refPath = parseTokenReference(originalValue);
    if (refPath) {
      return tokenPathToScssRef(refPath);
    }
  }

  return formatScssValue(value);
}

function formatScssValue(value: any): string {
  if (typeof value === "string") {
    if (
      value.startsWith("fn.map-deep-get(") ||
      value.startsWith("ref.$") ||
      value.startsWith("sys.$")
    ) {
      return value;
    }
    if (value.startsWith("#") || value.startsWith("rgb") || value.startsWith("hsl")) {
      return value;
    }
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      return value;
    }
    return `"${value}"`;
  }

  if (typeof value === "number") {
    return value.toString();
  }

  if (typeof value === "object" && value !== null) {
    return formatScssMap(value);
  }

  return String(value);
}

function formatScssMap(obj: Record<string, any>, indentLevel: number = 0): string {
  const indent = "  ".repeat(indentLevel);
  const innerIndent = "  ".repeat(indentLevel + 1);

  const entries = Object.entries(obj).map(([key, value]) => {
    const scssKey = `"${toKebabCase(key)}"`;

    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      return `${innerIndent}${scssKey}: ${formatScssMap(value, indentLevel + 1)}`;
    } else {
      return `${innerIndent}${scssKey}: ${formatScssValue(value)}`;
    }
  });

  return `(\n${entries.join(",\n")}\n${indent})`;
}

function buildNestedMap(tokens: TransformedToken[], pathOffset: number = 0): Record<string, any> {
  const result: Record<string, any> = {};

  for (const token of tokens) {
    const pathParts = token.path.slice(pathOffset);
    let current = result;

    for (let i = 0; i < pathParts.length - 1; i++) {
      const key = pathParts[i];
      if (!current[key]) {
        current[key] = {};
      }
      current = current[key];
    }

    const lastKey = pathParts[pathParts.length - 1];

    if (
      token.original?.value &&
      typeof token.original.value === "object" &&
      !Array.isArray(token.original.value)
    ) {
      const value = token.value;
      current[lastKey] =
        token.type === "custom-shadow"
          ? Object.fromEntries(
              Object.entries(value).map(([key, part]) => [
                key,
                ["offsetX", "offsetY", "radius", "spread"].includes(key) && typeof part === "number"
                  ? `${part}px`
                  : part,
              ]),
            )
          : value;
    } else {
      current[lastKey] = token.value;
    }
  }

  return result;
}

const sizePx: Transform = {
  type: "value",
  name: "size/px",
  transitive: true,
  filter: (token) => {
    return (
      token.type === "dimension" &&
      !token.path.includes("opacity") &&
      typeof token.value === "number"
    );
  },
  transform: (token) => {
    return `${token.value}px`;
  },
};

const formatScssRef = ({ dictionary }: { dictionary: Dictionary }) => {
  const tokens = dictionary.allTokens;

  const getTokensByPath = (pathPrefix: string[]) => {
    return tokens.filter(
      (t) => t.path.length > pathPrefix.length && pathPrefix.every((part, i) => t.path[i] === part),
    );
  };

  const elevation = getTokensByPath(["effect", "elevation"]);
  const color = getTokensByPath(["ref", "color"]);
  const radius = getTokensByPath(["ref", "radius"]);
  const space = getTokensByPath(["ref", "space"]);
  const typo = getTokensByPath(["ref", "typo"]);
  const breakpoint = getTokensByPath(["ref", "breakpoint"]);
  const opacity = getTokensByPath(["ref", "opacity"]);
  const size = getTokensByPath(["ref", "size"]);
  const font = getTokensByPath(["typography"]);

  let output = "// Auto-generated by build-tokens.ts - DO NOT EDIT\n\n";

  if (elevation.length > 0) {
    const elevationMap = buildNestedMap(elevation, 2);
    output += `$elevation: ${formatScssMap(elevationMap)};\n\n`;
  }

  if (color.length > 0) {
    const colorMap = buildNestedMap(color, 2);
    output += `$color: ${formatScssMap(colorMap)};\n\n`;
  }

  if (radius.length > 0) {
    const radiusMap = buildNestedMap(radius, 2);
    output += `$radius: ${formatScssMap(radiusMap)};\n\n`;
  }

  if (space.length > 0) {
    const spaceMap = buildNestedMap(space, 2);
    output += `$space: ${formatScssMap(spaceMap)};\n\n`;
  }

  if (typo.length > 0) {
    const typoMap = buildNestedMap(typo, 2);
    output += `$typo: ${formatScssMap(typoMap)};\n\n`;
  }

  if (breakpoint.length > 0) {
    const breakpointMap = buildNestedMap(breakpoint, 2);
    output += `$breakpoint: ${formatScssMap(breakpointMap)};\n\n`;
  }

  if (opacity.length > 0) {
    const opacityMap = buildNestedMap(opacity, 2);
    output += `$opacity: ${formatScssMap(opacityMap)};\n\n`;
  }

  if (size.length > 0) {
    const sizeMap = buildNestedMap(size, 2);
    output += `$size: ${formatScssMap(sizeMap)};\n\n`;
  }

  output += `$layout: ();\n\n`;

  if (font.length > 0) {
    const fontMap = buildNestedMap(font, 1);
    output += `$font: ${formatScssMap(fontMap)};\n\n`;
  }

  output += `$all: (\n`;
  output += `  "elevation": $elevation,\n`;
  output += `  "color": $color,\n`;
  output += `  "radius": $radius,\n`;
  output += `  "space": $space,\n`;
  output += `  "typo": $typo,\n`;
  output += `  "breakpoint": $breakpoint,\n`;
  output += `  "opacity": $opacity,\n`;
  output += `  "size": $size,\n`;
  output += `  "layout": $layout,\n`;
  output += `  "font": $font\n`;
  output += `);\n`;

  return output;
};

const formatScssSys = ({ dictionary }: { dictionary: Dictionary }) => {
  const tokens = dictionary.allTokens;

  let output = "// Auto-generated by build-tokens.ts - DO NOT EDIT\n";
  output += '@use "../functions" as fn;\n';
  output += '@use "./ref" as ref;\n\n';

  const lightColorTokens = tokens.filter(
    (t) => t.path[0] === "sys" && t.path[1] === "light" && t.path[2] === "color",
  );
  const darkColorTokens = tokens.filter(
    (t) => t.path[0] === "sys" && t.path[1] === "dark" && t.path[2] === "color",
  );

  const buildColorMap = (colorTokens: TransformedToken[]) => {
    const map: Record<string, any> = {};

    for (const token of colorTokens) {
      const pathParts = token.path.slice(3);
      let current = map;

      for (let i = 0; i < pathParts.length - 1; i++) {
        const key = pathParts[i];
        if (!current[key]) {
          current[key] = {};
        }
        current = current[key];
      }

      const lastKey = pathParts[pathParts.length - 1];
      current[lastKey] = resolveTokenValue(token);
    }

    return map;
  };

  if (lightColorTokens.length > 0) {
    const lightMap = buildColorMap(lightColorTokens);
    output += `$color-light: ${formatScssMap(lightMap)};\n\n`;
  }

  if (darkColorTokens.length > 0) {
    const darkMap = buildColorMap(darkColorTokens);
    output += `$color-dark: ${formatScssMap(darkMap)};\n\n`;
  }

  output += `$base: (\n`;
  output += `  "elevation": ref.$elevation,\n`;
  output += `  "radius": ref.$radius,\n`;
  output += `  "space": ref.$space,\n`;
  output += `  "typo": ref.$typo,\n`;
  output += `  "breakpoint": ref.$breakpoint,\n`;
  output += `  "opacity": ref.$opacity,\n`;
  output += `  "layout": ref.$layout,\n`;
  output += `  "size": ref.$size,\n`;
  output += `  "font": ref.$font\n`;
  output += `);\n`;

  return output;
};

const formatUnoPreset = ({ dictionary }: { dictionary: Dictionary }) => {
  const tokens = dictionary.allTokens;

  const getTokensByPath = (pathPrefix: string[]) => {
    return tokens.filter(
      (t) => t.path.length > pathPrefix.length && pathPrefix.every((part, i) => t.path[i] === part),
    );
  };

  const buildSysColors = () => {
    const lightColorTokens = tokens.filter(
      (t) => t.path[0] === "sys" && t.path[1] === "light" && t.path[2] === "color",
    );

    const colorMap: Record<string, Record<string, string>> = {};

    for (const token of lightColorTokens) {
      const category = token.path[3];
      const name = token.path.slice(4).join("-");

      if (!colorMap[category]) {
        colorMap[category] = {};
      }

      const varName = `--sys-color-${category}-${name}`;
      const themeKey = name.replace(/-([a-z])/g, (_, letter: string) => letter.toUpperCase());
      colorMap[category][themeKey] = `var(${varName})`;
    }

    return colorMap;
  };

  const buildRadius = () => {
    const radiusTokens = getTokensByPath(["ref", "radius"]);
    const radiusMap: Record<string, string> = {};

    for (const token of radiusTokens) {
      const name = token.path[2];
      radiusMap[name] = `var(--sys-radius-${name})`;
    }

    return radiusMap;
  };

  const buildBreakpoints = () => {
    const breakpointTokens = getTokensByPath(["ref", "breakpoint"]);
    const breakpointMap: Record<string, string> = {};

    for (const token of breakpointTokens) {
      const name = token.path[2];
      breakpointMap[name] = typeof token.value === "number" ? `${token.value}px` : token.value;
    }

    return breakpointMap;
  };

  const buildBoxShadow = () => {
    const elevationTokens = getTokensByPath(["effect", "elevation", "raised"]);
    const shadowMap: Record<string, string> = {};

    for (const token of elevationTokens) {
      const name = token.path[3];
      const val = token.value;

      if (typeof val === "object" && val.shadowType === "dropShadow") {
        const { offsetX, offsetY, radius, spread, color } = val;
        shadowMap[name] = `${offsetX}px ${offsetY}px ${radius}px ${spread}px ${color}`;
      }
    }

    return shadowMap;
  };

  const buildSpaces = () => {
    const spaceTokens = getTokensByPath(["ref", "space"]);
    const spaceMap: Record<string, string> = {};

    for (const token of spaceTokens) {
      const name = token.path[2];
      spaceMap[name] = `var(--sys-space-${name})`;
    }

    return spaceMap;
  };

  const buildSizes = () => {
    const sizeTokens = tokens.filter(
      (t) => t.path[0] === "ref" && t.path[1] === "size" && t.path.length === 3,
    );
    const sizeMap: Record<string, string> = {};

    for (const token of sizeTokens) {
      const name = token.path[2];
      sizeMap[name] = typeof token.value === "number" ? `${token.value}px` : token.value;
    }

    return sizeMap;
  };

  const buildIconSizes = () => {
    const iconTokens = getTokensByPath(["ref", "size", "icon"]);
    const iconMap: Record<string, string> = {};

    for (const token of iconTokens) {
      const name = token.path[3];
      iconMap[name] = typeof token.value === "number" ? `${token.value}px` : token.value;
    }

    return iconMap;
  };

  const buildTypography = () => {
    const typoTokens = tokens.filter((t) => t.path[0] === "typography");
    const typoMap: Record<string, Record<string, any>> = {};

    for (const token of typoTokens) {
      const category = token.path[1];
      const size = token.path[2];
      const prop = token.path[3];

      if (!typoMap[category]) {
        typoMap[category] = {};
      }
      if (!typoMap[category][size]) {
        typoMap[category][size] = {};
      }

      const property = toKebabCase(prop);
      typoMap[category][size][property] = `var(--sys-font-${category}-${size}-${property})`;
      typoMap[category][size]["font-family"] = "var(--sys-typo-family-sans)";
      typoMap[category][size]["text-decoration"] = "none";
    }

    return typoMap;
  };

  const sysColors = buildSysColors();
  const radius = buildRadius();
  const breakpoints = buildBreakpoints();
  const boxShadow = buildBoxShadow();
  const spaces = buildSpaces();
  const sizes = buildSizes();
  const iconSizes = buildIconSizes();
  const typography = buildTypography();

  let output = `// Auto-generated by build-tokens.ts - DO NOT EDIT
import type { Preset } from "unocss";

// Token values
const spaces = ${JSON.stringify(spaces, null, 2)} as const;

const sizes = ${JSON.stringify(sizes, null, 2)} as const;

const iconSizes = ${JSON.stringify(iconSizes, null, 2)} as const;

const typography = ${JSON.stringify(typography, null, 2)} as const;

// Property mappings for space utilities
const spaceProps: Record<string, Record<string, string>> = {
  p: { padding: "" },
  pt: { "padding-top": "" },
  pb: { "padding-bottom": "" },
  pl: { "padding-left": "" },
  pr: { "padding-right": "" },
  px: { "padding-left": "", "padding-right": "" },
  py: { "padding-top": "", "padding-bottom": "" },
  m: { margin: "" },
  mt: { "margin-top": "" },
  mb: { "margin-bottom": "" },
  ml: { "margin-left": "" },
  mr: { "margin-right": "" },
  mx: { "margin-left": "", "margin-right": "" },
  my: { "margin-top": "", "margin-bottom": "" },
  gap: { gap: "" },
};

// Property mappings for size utilities
const sizeProps: Record<string, string> = {
  w: "width",
  h: "height",
  "min-w": "min-width",
  "min-h": "min-height",
  "max-w": "max-width",
  "max-h": "max-height",
};

export const presetInk = () => ({
  name: "preset-ink",
  theme: {
    colors: ${JSON.stringify(sysColors, null, 4).replace(/\n/g, "\n    ")},
    borderRadius: ${JSON.stringify(radius, null, 4).replace(/\n/g, "\n    ")},
    breakpoints: ${JSON.stringify(breakpoints, null, 4).replace(/\n/g, "\n    ")},
    boxShadow: ${JSON.stringify(boxShadow, null, 4).replace(/\n/g, "\n    ")},
  },
  rules: [
    // Space utilities (padding, margin, gap)
    [
      /^(p|pt|pb|pl|pr|px|py|m|mt|mb|ml|mr|mx|my|gap)-(xs|sm|md|lg|xl)$/,
      ([, prop, space]) => {
        const value = spaces[space as keyof typeof spaces];
        if (!value) return;

        const props = spaceProps[prop];
        if (!props) return;

        const result: Record<string, string> = {};
        for (const cssProp of Object.keys(props)) {
          result[cssProp] = value;
        }
        return result;
      },
    ],

    // Size utilities (width, height)
    [
      /^(w|h|min-w|min-h|max-w|max-h)-(xs|sm|md|lg|xl)$/,
      ([, prop, size]) => {
        const value = sizes[size as keyof typeof sizes];
        if (!value) return;

        const cssProp = sizeProps[prop];
        if (!cssProp) return;

        return { [cssProp]: value };
      },
    ],

    // Icon size utilities
    [
      /^iconsize-(sm|md|lg)$/,
      ([, size]) => {
        const value = iconSizes[size as keyof typeof iconSizes];
        if (!value) return;

        return { width: value, height: value };
      },
    ],

    // Font style utilities
    [
      /^font-(label|title|body|headline)-(sm|md|lg)(-mono)?(-underlined)?$/,
      ([, category, size, mono, underlined]) => {
        const categoryStyles = typography[category as keyof typeof typography];
        if (!categoryStyles) return;
        const style = categoryStyles[size as keyof typeof categoryStyles];
        if (!style) return;
        return {
          ...style,
          "font-family": mono ? "var(--sys-typo-family-mono)" : "var(--sys-typo-family-sans)",
          "text-decoration": underlined ? "underline" : "none",
        };
      },
    ],
    ["font-mono", { "font-family": "var(--sys-typo-family-mono)" }],
    ["font-sans", { "font-family": "var(--sys-typo-family-sans)" }],
    ["underline", { "text-decoration": "underline" }],
    ["no-underline", { "text-decoration": "none" }],
  ],
} satisfies Preset);

export default presetInk;
`;

  return output;
};

const formatScssComp = ({ dictionary }: { dictionary: Dictionary }) => {
  const tokens = dictionary.allTokens;

  let output = "// Auto-generated by build-tokens.ts - DO NOT EDIT\n";
  output += '@use "../functions" as fn;\n';
  output += '@use "./ref" as ref;\n';
  output += '@use "./sys" as sys;\n\n';

  const lightTokens = tokens.filter((t) => t.path[0] === "comp" && t.path[1] === "light");
  const darkTokens = tokens.filter((t) => t.path[0] === "comp" && t.path[1] === "dark");

  const buildCompMap = (compTokens: TransformedToken[]) => {
    const map: Record<string, any> = {};

    for (const token of compTokens) {
      const pathParts = token.path.slice(2);
      let current = map;

      for (let i = 0; i < pathParts.length - 1; i++) {
        const key = pathParts[i];
        if (!current[key]) {
          current[key] = {};
        }
        current = current[key];
      }

      const lastKey = pathParts[pathParts.length - 1];
      current[lastKey] = resolveTokenValue(token);
    }

    return map;
  };

  if (lightTokens.length > 0) {
    const lightMap = buildCompMap(lightTokens);
    output += `$light: ${formatScssMap(lightMap)};\n\n`;
  } else {
    output += `$light: ();\n\n`;
  }

  if (darkTokens.length > 0) {
    const darkMap = buildCompMap(darkTokens);
    output += `$dark: ${formatScssMap(darkMap)};\n\n`;
  } else {
    output += `$dark: ();\n\n`;
  }

  output += `$all: (\n`;
  output += `  "light": $light,\n`;
  output += `  "dark": $dark\n`;
  output += `);\n`;

  return output;
};

interface PlatformConfig {
  name: string;
  buildPath: string;
  transformGroup?: string;
  transforms?: string[];
  files: SDFile[];
}

function createScssPlatform(outputDirectory: string): PlatformConfig {
  return {
    name: "scss",
    buildPath: `${outputDirectory}/`,
    transforms: ["name/kebab", "size/px"],
    files: [
      {
        destination: "_ref.scss",
        format: "scss/ref",
        filter: (token) => {
          const path = token.path;
          return path[0] === "ref" || path[0] === "effect" || path[0] === "typography";
        },
      },
      {
        destination: "_sys.scss",
        format: "scss/sys",
        filter: (token) => token.path[0] === "sys",
      },
      {
        destination: "_comp.scss",
        format: "scss/comp",
        filter: (token) => token.path[0] === "comp",
      },
    ],
  };
}

function createUnocssPlatform(outputDirectory: string): PlatformConfig {
  return {
    name: "unocss",
    buildPath: `${outputDirectory}/`,
    transforms: ["name/kebab", "size/px"],
    files: [
      {
        destination: "preset-ink.ts",
        format: "unocss/preset",
      },
    ],
  };
}

async function main() {
  const startTime = Date.now();
  process.stdout.write("🎨 Building design tokens...\n\n");

  const { repositoryRoot, tokenFile } = parseArguments(process.argv.slice(2));
  const packageDirectory = "packages/web";
  const outputDirectory = resolve(repositoryRoot, packageDirectory, "styles/tokens");
  const unocssOutputDirectory = resolve(repositoryRoot, packageDirectory, "styles/uno");
  const tokenPath = resolve(repositoryRoot, tokenFile);

  process.stdout.write(`📖 Reading tokens from: ${tokenPath}\n`);

  try {
    const source: unknown = JSON.parse(readFileSync(tokenPath, "utf8"));
    validateTokenSource(source);
    const sd = new StyleDictionary({
      tokens: source,
      hooks: {
        transforms: {
          "size/px": sizePx,
        },
        formats: {
          "scss/ref": formatScssRef,
          "scss/sys": formatScssSys,
          "scss/comp": formatScssComp,
          "unocss/preset": formatUnoPreset,
        },
      },
      platforms: {
        scss: createScssPlatform(outputDirectory),
        unocss: createUnocssPlatform(unocssOutputDirectory),
      },
      log: {
        verbosity: "default",
        errors: { brokenReferences: "throw" },
      },
    });

    await sd.buildAllPlatforms();

    const elapsed = Date.now() - startTime;
    process.stdout.write("\n✅ Design tokens built successfully!\n");
    process.stdout.write(`\n📁 SCSS output: ${outputDirectory}/\n`);
    process.stdout.write("  - _ref.scss\n");
    process.stdout.write("  - _sys.scss\n");
    process.stdout.write("  - _comp.scss\n");
    process.stdout.write(`\n📁 UnoCSS output: ${unocssOutputDirectory}/\n`);
    process.stdout.write("  - preset-ink.ts\n");
    process.stdout.write(`\n⏱️  Completed in ${elapsed}ms\n`);
  } catch (error) {
    process.stderr.write("\n❌ Error building design tokens:\n");
    process.stderr.write(String(error) + "\n");
    if (error instanceof Error && error.stack) {
      process.stderr.write(error.stack + "\n");
    }
    process.exit(1);
  }
}

main();
