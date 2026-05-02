import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
// For GitHub Pages deployment: set VITE_BASE_PATH env var (e.g. "/deep-network/")
// or override here. For custom domain or root deploy, leave as "/".
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || "/",
  build: {
    outDir: "dist",
    sourcemap: mode !== "production",
  },
  server: {
    port: 5173,
    host: true,
  },
}));
