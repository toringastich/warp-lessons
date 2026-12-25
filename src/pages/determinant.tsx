import ArticleShell from "../ArticleShell";
import Article from "../articles/determinant.mdx";
import { mount } from "../mount";
import "../styles.css";

export const page = (
  <ArticleShell
    title="The Determinant"
    subtitle="The number that measures a matrix"
    date="Summer 2026"
  >
    <Article />
  </ArticleShell>
);

mount(page);
