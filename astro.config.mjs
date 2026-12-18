import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://blog.n-kisapov.ru",
  integrations: [
    sitemap({
      // The journal currently contains a placeholder, not a published article.
      filter: (page) => !page.includes("/journal/"),
    }),
  ],
  devToolbar: {
    enabled: false,
  },
});
