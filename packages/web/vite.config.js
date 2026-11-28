import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import UnoCSS from "unocss/vite";
import { resolve } from "path";
import packageJson from "./package.json" with { type: "json" };

const externalDependencies = Object.keys({
  ...packageJson.dependencies,
  ...packageJson.peerDependencies,
});
const isExternalDependency = (id) =>
  externalDependencies.some((dependency) => id === dependency || id.startsWith(`${dependency}/`));

export default defineConfig({
  plugins: [vue(), UnoCSS()],

  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "InKCreUIWeb",
      fileName: "index",
      formats: ["es"],
    },
    sourcemap: "inline",
    outDir: "dist",
    rollupOptions: {
      external: isExternalDependency,

      output: {
        globals: {
          vue: "Vue",
        },
      },
    },
  },

  css: {
    preprocessorOptions: {
      scss: {
        additionalData: (source, file) => {
          if (file.includes("src/components/")) {
            return `@use "@inkcre/ui-web/styles/mixins" as *;@use "@inkcre/ui-web/styles/functions" as *;${source}`;
          }
          return source;
        },
      },
    },
  },

  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
      "@inkcre/ui-web/styles": resolve(__dirname, "styles"),
    },
  },
});
