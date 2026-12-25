// Draws the 1200x630 link-preview image for each page into public/cards/.
// Run `npm run cards` after adding an article or changing a title, and commit
// the PNGs. Needs Google Chrome; the deploy does not run this.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const CHROME =
  process.env.CHROME ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const BLUE = "#2d70b3";
const GREEN = "#388c46";
const ORANGE = "#c1653a";

// Graph coordinates: origin at (880, 350), 80px to a unit, y up.
const px = ([x, y]) => [880 + 80 * x, 350 - 80 * y];
const pt = (v) => px(v).map((n) => n.toFixed(1)).join(",");
const apply = ([a, b, c, d], [x, y]) => [a * x + b * y, c * x + d * y];

const arrow = (v, color, from = [0, 0]) => {
  const [x1, y1] = px(from);
  const [x2, y2] = px(v);
  const len = Math.hypot(x2 - x1, y2 - y1);
  const [ux, uy] = [(x2 - x1) / len, (y2 - y1) / len];
  const [bx, by] = [x2 - 22 * ux, y2 - 22 * uy];
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width="6"/>
    <polygon points="${x2},${y2} ${bx - 11 * uy},${by + 11 * ux} ${bx + 11 * uy},${by - 11 * ux}" fill="${color}"/>`;
};
const polygon = (points, color, fill = 0.13, extra = "") =>
  `<polygon points="${points.map(pt).join(" ")}" fill="${color}" fill-opacity="${fill}" stroke="${color}" stroke-opacity="0.6" stroke-width="2.5" ${extra}/>`;
const circle = Array.from({ length: 120 }, (_, i) => [
  Math.cos((i * Math.PI) / 60),
  Math.sin((i * Math.PI) / 60),
]);
const ghost = polygon(circle, "#7a828f", 0, 'stroke-dasharray="7 7"');
const line = (v, color) =>
  `<polyline points="${pt(v.map((n) => -n))} ${pt(v)}" stroke="${color}" stroke-width="2.5" stroke-dasharray="9 8" stroke-opacity="0.7"/>`;
const unitSquare = (m) =>
  [[0, 0], [1, 0], [1, 1], [0, 1]].map((p) => apply(m, p));

// Symmetric, so its eigenvectors are its singular directions: (1,1)/√2
// stretched by 2.4 and (1,-1)/√2 by 0.8.
const SYM = [1.6, 0.8, 0.8, 1.6];
const DIAG = [Math.SQRT1_2, Math.SQRT1_2];
const ANTI = [-Math.SQRT1_2, Math.SQRT1_2];

const CARDS = {
  home: {
    title: ["Interactive articles", "about matrices"],
    sub: ["Read a little, watch space move,", "then try it yourself."],
    foot: "Free in your browser, no account",
    art: ghost + polygon(circle.map((p) => apply(SYM, p)), BLUE),
  },
  determinant: {
    title: ["The Determinant"],
    sub: ["The number that measures a matrix"],
    art:
      polygon(unitSquare([2, 1, 0.5, 1.75]), GREEN) +
      arrow([2, 0.5], BLUE) +
      arrow([1, 1.75], GREEN),
  },
  svd: {
    title: ["Singular Values"],
    sub: ["Every matrix is a stretch in disguise"],
    art:
      ghost +
      polygon(circle.map((p) => apply(SYM, p)), BLUE) +
      arrow(apply(SYM, DIAG), ORANGE) +
      arrow(apply(SYM, ANTI), GREEN),
  },
  "reading-a-matrix": {
    title: ["Reading a Matrix"],
    sub: ["What a 2×2 matrix is really made of"],
    art:
      ghost +
      polygon(unitSquare(SYM), GREEN) +
      arrow([1.6, 0.8], BLUE) +
      arrow([0.8, 1.6], GREEN),
  },
  eigenvectors: {
    title: ["Eigenvectors"],
    sub: ["The vectors that refuse to turn"],
    art:
      line([2.3, 2.3], ORANGE) +
      line([-2.3, 2.3], GREEN) +
      arrow(apply(SYM, DIAG), ORANGE) +
      arrow(apply(SYM, ANTI), GREEN),
  },
  "cross-product": {
    title: ["The Cross Product"],
    sub: ["A vector that measures a", "parallelogram, in 3D"],
    // A flat oblique sketch: two vectors on the floor, their product upright.
    art:
      polygon([[0, 0], [1.9, -0.35], [2.7, 0.55], [0.8, 0.9]], GREEN) +
      arrow([1.9, -0.35], BLUE) +
      arrow([0.8, 0.9], GREEN) +
      arrow([0, 2.3], ORANGE),
  },
};

const text = (lines, y, step, attrs) =>
  lines
    .map((l, i) => `<text x="80" y="${y + i * step}" ${attrs}>${l}</text>`)
    .join("\n");

const svg = ({
  title,
  sub,
  art,
  foot = "An interactive article, free in your browser",
}) => {
  const size = title.length > 1 ? 58 : 66;
  const top = title.length > 1 ? 258 : 300;
  const subTop = top + (title.length - 1) * 70 + 62;
  const grid = [
    ...Array.from({ length: 16 }, (_, i) => `<line x1="${i * 90}" y1="-60" x2="${i * 90}" y2="690"/>`),
    ...Array.from({ length: 8 }, (_, i) => `<line x1="-300" y1="${i * 90}" x2="1500" y2="${i * 90}"/>`),
  ].join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" font-family="-apple-system, 'Helvetica Neue', Arial, sans-serif">
  <rect width="1200" height="630" fill="#fbfcfd"/>
  <g transform="skewX(-18)" stroke="#e5eaf0" stroke-width="1.5">${grid}</g>
  <text x="80" y="112" font-size="30" fill="${BLUE}">▦</text>
  <text x="122" y="110" font-size="23" font-weight="700" fill="${BLUE}" letter-spacing="3.4">WARP LESSONS</text>
  ${text(title, top, 70, `font-size="${size}" font-weight="800" fill="#2b2f36" letter-spacing="-1.8"`)}
  ${text(sub, subTop, 40, 'font-size="29" fill="#6b7480"')}
  <text x="80" y="556" font-size="26" font-weight="600" fill="${BLUE}">${foot}</text>
  <g stroke="#c9d2dc" stroke-width="2"><line x1="660" y1="350" x2="1120" y2="350"/><line x1="880" y1="130" x2="880" y2="570"/></g>
  <g fill="none">${art}</g>
</svg>`;
};

const work = mkdtempSync(join(tmpdir(), "cards-"));
mkdirSync("public/cards", { recursive: true });
for (const [slug, card] of Object.entries(CARDS)) {
  const src = join(work, `${slug}.svg`);
  writeFileSync(src, svg(card));
  execFileSync(
    CHROME,
    [
      "--headless",
      "--disable-gpu",
      "--hide-scrollbars",
      "--force-device-scale-factor=1",
      "--window-size=1200,630",
      `--screenshot=${resolve("public/cards", `${slug}.png`)}`,
      `file://${src}`,
    ],
    { stdio: "ignore" },
  );
  console.log(`public/cards/${slug}.png`);
}
rmSync(work, { recursive: true });
