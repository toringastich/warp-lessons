import ArticleShell from "../ArticleShell";
import Article from "../articles/cross-product.mdx";
import { mount } from "../mount";
import "../styles.css";

export const page = (
  <ArticleShell
    title="The Cross Product"
    subtitle="A vector that measures a parallelogram — in 3D"
    date="Summer 2026"
  >
    <Article />
  </ArticleShell>
);

mount(page);
