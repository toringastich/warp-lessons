import { resolve } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import mdx from "@mdx-js/rollup";

const SITE = "https://toringastich.github.io/warp-lessons/";

/**
 * Canonical link and social-preview tags, derived from the <title> and
 * description each page already has, so a new article gets them for free. The
 * one thing to add by hand is its image: `npm run cards`.
 */
function previewTags(): Plugin {
  return {
    name: "preview-tags",
    transformIndexHtml(html, ctx) {
      const slug = ctx.path.replace(/^\/|index\.html$|\/$/g, "").replace(/\/$/, "");
      const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
      const description = html.match(
        /name="description"\s+content="([^"]*)"/,
      )?.[1];
      if (!title || !description)
        throw new Error(`${ctx.path}: needs a <title> and a description`);
      const url = SITE + (slug && `${slug}/`);
      const image = `${SITE}cards/${slug || "home"}.png`;
      const meta = (key: "property" | "name", k: string, content: string) => ({
        tag: "meta",
        attrs: { [key]: k, content },
        injectTo: "head" as const,
      });
      return [
        { tag: "link", attrs: { rel: "canonical", href: url }, injectTo: "head" },
        meta("property", "og:type", slug ? "article" : "website"),
        meta("property", "og:site_name", "Warp Lessons"),
        meta("property", "og:url", url),
        meta("property", "og:title", title),
        meta("property", "og:description", description),
        meta("property", "og:image", image),
        meta("property", "og:image:width", "1200"),
        meta("property", "og:image:height", "630"),
        meta("name", "twitter:card", "summary_large_image"),
        meta("name", "twitter:title", title),
        meta("name", "twitter:description", description),
        meta("name", "twitter:image", image),
      ];
    },
  };
}

// base matches the GitHub Pages project path. For the SoME submission the
// article URL must stay frozen during peer review (Aug 16-30) — hold
// deploys then.
//
// Multi-page build: each article is its own static page with a clean,
// stable URL (…/warp-lessons/eigenvectors/). Adding an article = a new
// .mdx file + an entry in `input` + a stub index.html + a card in
// scripts/cards.mjs. scripts/prerender.mjs picks it up from ARTICLES.
export default defineConfig({
  base: "/warp-lessons/",
  plugins: [
    previewTags(),
    { enforce: "pre", ...mdx({ jsxImportSource: "react" }) },
    react({ include: /\.(jsx|js|mdx|md|tsx|ts)$/ }),
  ],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        eigenvectors: resolve(__dirname, "eigenvectors/index.html"),
        "cross-product": resolve(__dirname, "cross-product/index.html"),
        determinant: resolve(__dirname, "determinant/index.html"),
        svd: resolve(__dirname, "svd/index.html"),
        "reading-a-matrix": resolve(__dirname, "reading-a-matrix/index.html"),
      },
    },
  },
  server: { port: 5176, strictPort: true },
});
