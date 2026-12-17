// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: process.env.SITE_BASE || "/",
  site: "https://ysdatasci.github.io",
  vite: {
    plugins: [tailwindcss()],
  },
});
