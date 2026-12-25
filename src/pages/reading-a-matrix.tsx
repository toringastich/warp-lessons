import ArticleShell from "../ArticleShell";
import Article from "../articles/reading-a-matrix.mdx";
import { mount } from "../mount";
import "../styles.css";

export const page = (
  <ArticleShell
    title="Reading a Matrix"
    subtitle="What a 2×2 matrix is really made of"
    date="Summer 2026"
  >
    <Article />
  </ArticleShell>
);

mount(page);
