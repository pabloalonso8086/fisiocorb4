// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// El sitemap es genera a src/pages/sitemap.xml.ts (amb els hreflang reals de cada pàgina).
export default defineConfig({
  site: "https://fisiocorb.cat",
  trailingSlash: "always",
  build: { format: "directory" },
  prefetch: { prefetchAll: false, defaultStrategy: "hover" },
  vite: { plugins: [tailwindcss()] },
});
