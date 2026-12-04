import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: process.env.PAGES_ORIGIN || "https://peninsuladgc.org",
  base: process.env.PAGES_BASE_PATH || "/",
  output: "static",
  publicDir: "./client/public",
  server: { port: 3000 },
  integrations: [react(), sitemap()],
  vite: { plugins: [tailwindcss()] },
});
