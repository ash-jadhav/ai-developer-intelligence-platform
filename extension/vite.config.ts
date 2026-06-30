import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";
import { copyFileSync, mkdirSync } from "fs";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "copy-manifest-and-css",
      writeBundle() {
        // Copy manifest
        try {
          copyFileSync(
            resolve(__dirname, "public/manifest.json"),
            resolve(__dirname, "dist/manifest.json")
          );
        } catch {}

        // Copy icons directory if it exists
        try {
          mkdirSync(resolve(__dirname, "dist/icons"), { recursive: true });
        } catch {}

        // Copy content css
        try {
          copyFileSync(
            resolve(__dirname, "src/content/content.css"),
            resolve(__dirname, "dist/content.css")
          );
        } catch {}
      },
    },
  ],
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        popup: resolve(__dirname, "popup.html"),
        sidepanel: resolve(__dirname, "sidepanel.html"),
        options: resolve(__dirname, "options.html"),
        background: resolve(__dirname, "src/background/index.ts"),
        content: resolve(__dirname, "src/content/index.ts"),
      },
      output: {
        manualChunks: undefined,
        entryFileNames: (chunkInfo) => {
          if (chunkInfo.name === "background") return "background.js";
          if (chunkInfo.name === "content") return "content.js";
          return "assets/[name]-[hash].js";
        },
        chunkFileNames: "assets/[name]-[hash].js",
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === "content.css") return "content.css";
          return "assets/[name]-[hash][extname]";
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "src"),
    },
  },
});
