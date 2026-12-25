import { StrictMode, type ReactElement } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

/**
 * Put a page on screen. In production the HTML already holds the rendered page
 * (scripts/prerender.mjs), so React adopts it; on the dev server the root is
 * empty and React renders from scratch. Under Node, during that prerender,
 * there is no document and nothing to mount.
 */
export function mount(page: ReactElement) {
  if (typeof document === "undefined") return;
  const root = document.getElementById("root")!;
  const tree = <StrictMode>{page}</StrictMode>;
  if (root.firstElementChild) hydrateRoot(root, tree);
  else createRoot(root).render(tree);
}
