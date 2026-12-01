import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { vanillaExtractPlugin } from "@vanilla-extract/vite-plugin";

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
  plugins: [react(), vanillaExtractPlugin()],
  resolve: {
    alias: {
      "@/assets": "./src/assets",
      "@/components": "./src/components",
      "@/elements": "./src/elements",
      "@/routes": "./src/routes",
      "@/utils": "./src/utils",
    },
  },
});
