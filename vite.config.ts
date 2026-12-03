import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";
import tsconfigPaths from "vite-tsconfig-paths";
import { fileURLToPath, URL } from "url";

const createAliasPath = (folder: string) => ({
  find: `@/${folder}`,
  replacement: fileURLToPath(new URL(`./src/${folder}`, import.meta.url)),
});

// https://vite.dev/config/
export default defineConfig({
  base: "/special-doodle/",
  server: {
    open: true,
  },
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: "serve",
  },
  plugins: [react(), tsconfigPaths(), vanillaExtractPlugin()],
  resolve: {
    alias: [
      createAliasPath("assets"),
      createAliasPath("components"),
      createAliasPath("elements"),
      createAliasPath("hooks"),
      createAliasPath("routes"),
      createAliasPath("utils"),
    ],
  },
});
