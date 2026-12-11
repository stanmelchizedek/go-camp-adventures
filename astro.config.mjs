// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
  // Needed for the language links search engines read (hreflang). Change to your real address.
  site: "https://gocampadventures.com",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "de"],
    routing: { prefixDefaultLocale: false }, // English at /, German at /de/
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
