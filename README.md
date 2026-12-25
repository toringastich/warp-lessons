# Warp Lessons

**Live at [https://toringastich.github.io/warp-lessons/](https://toringastich.github.io/warp-lessons/)**

Interactive **articles** built on [Warp](https://warp.us.com): essay-style
exposition with live, manipulable Warp scenes embedded in the prose —
ending at the open sandbox.

The singular values article is the entry for the **non-video category of
3Blue1Brown's Summer of Math Exposition 2026** (deadline Aug 15; no deploys
during peer review Aug 16–30 — the entry URL must stay frozen).

## How articles work

Articles are MDX (`src/articles/*.mdx`): markdown prose with
`<WarpEmbed state={…} caption="…" />` dropped wherever a scene belongs.
Scenes load through Warp's own URL-hash state format (`warp.us.com/#s=…`) in
a lazily-mounted iframe — **authoring a scene is just building it in Warp
and copying the address bar** (constants live in `src/states.ts`). Embeds
boot only as the reader scrolls near them.

Each article is its own static page with a clean, stable URL
(`…/warp-lessons/eigenvectors/`). Adding an article = a new `.mdx` file, a
stub `<slug>/index.html`, an entry module in `src/pages/`, and one line each
in `vite.config.ts` and `src/articles/index.ts`.

Narration: the Listen button in the article header plays a recorded
voice-over when `audioUrl` is passed to `ArticleShell`, else falls back to
browser text-to-speech reading the article. Recordings can be added without
touching the player.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5176/warp-lessons/
npm run build
```

Pushes to `main` deploy to GitHub Pages.

## Search and link previews

The build renders every article into its HTML (`scripts/prerender.mjs`) and
writes `sitemap.xml`, so crawlers that skip JavaScript can read the text. React
then hydrates that HTML, so a component's first render must not depend on the
browser. Preview tags come from each page's `<title>` and description
(`vite.config.ts`). A new article also needs an entry in `scripts/cards.mjs`,
then `npm run cards` and committing the image.

## Copyright (c) 2026 Secant Labs. All rights reserved.

**Free for any class.** Teachers and students may, without asking:

- link to, assign and project Warp, Flux and Warp Lessons
- embed them in course sites, slides and free online textbooks
- use screenshots and recordings in lectures, handouts and papers

If you publish something that uses them, please credit "Warp by Secant Labs"
with a link to warp.us.com. More at https://secantlabs.org/teachers/.

Otherwise this software is proprietary. Except as stated above, no license,
express or implied, is granted to use, copy, modify, merge, publish,
distribute, sublicense, or sell copies of this software except under separate
written agreement.

For licensing inquiries: toringastich@gmail.com
