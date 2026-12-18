import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { unified } from "@astrojs/markdown-remark";

export default defineConfig({
  site: "https://blog.n-kisapov.ru",
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex],
    }),
  },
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
