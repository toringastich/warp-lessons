import ArticleShell from "../ArticleShell";
import Article from "../articles/svd.mdx";
import { mount } from "../mount";
import "../styles.css";

export const page = (
  <ArticleShell
    title="Singular Values"
    subtitle="Every matrix is a stretch in disguise"
    date="Summer 2026"
  >
    <Article />
  </ArticleShell>
);

mount(page);
