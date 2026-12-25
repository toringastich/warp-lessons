import ArticleShell from "../ArticleShell";
import Article from "../articles/eigenvectors.mdx";
import { mount } from "../mount";
import "../styles.css";

export const page = (
  <ArticleShell
    title="Eigenvectors"
    subtitle="The vectors that refuse to turn"
    date="Summer 2026"
  >
    <Article />
  </ArticleShell>
);

mount(page);
