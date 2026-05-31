/**
 * vite.spa.config.ts
 *
 * Plain SPA build for Django serving (test / production modes).
 * Run via deploy.sh — never used by the Vite dev server.
 *
 * WHAT THIS DOES
 *   1. Uses @vitejs/plugin-react (not TanStack Start) — no SSR, no Cloudflare Worker.
 *   2. Entry point: spa.html → src/spa-entry.tsx
 *   3. CSS is bundled normally — Tailwind processes styles.css via @tailwindcss/vite.
 *   4. Output: dist/index.html + dist/assets/* (copied into backend/frontend_dist/).
 *
 * WHAT THIS DOES NOT DO
 *   - Does NOT import or use @lovable.dev/vite-tanstack-config.
 *   - Does NOT change vite.config.ts (the dev server config) in any way.
 *   - Does NOT touch __root.tsx.
 */

import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import path from "path";

export default defineConfig(({ mode }) => {
  // Load .env.test or .env.production from the frontend directory
  const env = loadEnv(mode, path.resolve(__dirname), "VITE_");

  return {
    plugins: [
      react(),
      tailwindcss(),
      tsconfigPaths(),
    ],

    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },

    root: __dirname,

    build: {
      outDir: "dist",
      emptyOutDir: true,
      rollupOptions: {
        input: path.resolve(__dirname, "spa.html"),
        output: {
          entryFileNames: "assets/[name]-[hash].js",
          chunkFileNames: "assets/[name]-[hash].js",
          assetFileNames: "assets/[name]-[hash][extname]",
        },
      },
    },

    // Expose env vars to the bundle using Vite's standard mechanism
    envDir: __dirname,
  };
});
