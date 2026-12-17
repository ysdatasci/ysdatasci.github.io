// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { readFileSync } from "node:fs";

const profile = JSON.parse(readFileSync(new URL("./src/data/profile.json", import.meta.url), "utf8"));
const sites = JSON.parse(readFileSync(new URL("./src/sites.json", import.meta.url), "utf8"));

export default defineConfig({
  base: process.env.SITE_BASE || "/",
  site: sites[profile.locale],
  vite: {
    plugins: [tailwindcss()],
  },
});
