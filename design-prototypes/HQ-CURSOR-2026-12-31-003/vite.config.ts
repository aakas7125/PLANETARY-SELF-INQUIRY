import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const dir = dirname(fileURLToPath(import.meta.url));
const app = resolve(dir, "../../app");
const nm = resolve(app, "node_modules");

export default defineConfig({
  root: dir,
  plugins: [viteReact(), tailwindcss()],
  resolve: {
    alias: {
      "@": resolve(app, "src"),
      react: resolve(nm, "react"),
      "react-dom": resolve(nm, "react-dom"),
      "react/jsx-runtime": resolve(nm, "react/jsx-runtime"),
      "react/jsx-dev-runtime": resolve(nm, "react/jsx-dev-runtime"),
    },
    modules: [nm, "node_modules"],
  },
  build: {
    outDir: resolve(dir, ".build"),
    emptyOutDir: true,
    cssCodeSplit: false,
    minify: true,
    rollupOptions: {
      input: resolve(dir, "src/main.tsx"),
      output: {
        format: "iife",
        name: "PsiPreview",
        inlineDynamicImports: true,
        entryFileNames: "preview.js",
        assetFileNames: "preview.[ext]",
      },
    },
  },
});
