import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // GitHub Pages serves this repo at /Riakona-Electrical/
  base: process.env.GITHUB_PAGES === "true" ? "/Riakona-Electrical/" : "/",
  plugins: [react(), tailwindcss()],
});
