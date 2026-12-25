// Runs after `vite build`. Renders every page to HTML and puts it inside the
// built page's #root, so the article text is in the file itself: search engines
// that skip JavaScript, link scrapers and AI crawlers all see an empty <div>
// otherwise. Also writes sitemap.xml from the same list of articles.
//
// The browser then hydrates this HTML (src/mount.tsx), so components must
// render the same thing here as on their first client render.
import { readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";
import { createElement, StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { build } from "vite";

const SITE = "https://toringastich.github.io/warp-lessons/";
const SSR_DIR = resolve("node_modules/.prerender");
const EMPTY_ROOT = '<div id="root"></div>';

const { ARTICLES } = await load("src/articles/index.ts", "articles");
const pages = [
  { slug: "", entry: "src/main.tsx" },
  ...ARTICLES.map((a) => ({ slug: a.slug, entry: `src/pages/${a.slug}.tsx` })),
];

for (const { slug, entry } of pages) {
  const { page } = await load(entry, slug || "home");
  const html = renderToString(createElement(StrictMode, null, page));
  const file = resolve("dist", slug, "index.html");
  const shell = await readFile(file, "utf8");
  if (!shell.includes(EMPTY_ROOT)) throw new Error(`${file}: no empty #root`);
  // A function, because article text may contain `$&`-style patterns.
  await writeFile(
    file,
    shell.replace(EMPTY_ROOT, () => `<div id="root">${html}</div>`),
  );
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).length;
  console.log(`prerendered /${slug} (${words} words)`);
}

const urls = pages.map((p) => `  <url><loc>${SITE}${p.slug && p.slug + "/"}</loc></url>`);
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`,
);
await rm(SSR_DIR, { recursive: true, force: true });

async function load(entry, name) {
  await build({
    logLevel: "error",
    build: {
      ssr: entry,
      outDir: SSR_DIR,
      emptyOutDir: false,
      copyPublicDir: false,
      rollupOptions: { input: entry, output: { entryFileNames: `${name}.mjs` } },
    },
  });
  return import(pathToFileURL(resolve(SSR_DIR, `${name}.mjs`)).href);
}
