import { QUILL_SHAPES, VIEW, type QuillDetail } from "./geometry";

export type QuillSvgOptions = {
  /**
   * "full" is the detailed drawing; "cursor" is a thicker one that still
   * reads at pointer size.
   */
  detail?: QuillDetail;
  /** A band of light that crosses the pen now and then. */
  shine?: boolean;
  /** The soft shadow under the pen. */
  shadow?: boolean;
  /** The ink on the nib's tip. */
  ink?: string;
  /** Read aloud; without it the drawing is decoration. */
  title?: string;
  /** Unique on the page: it prefixes the drawing's gradient ids. */
  id: string;
};

// A white feather that reflects like silver: greys with white bands, and
// Hyper's blue where the light leaves it.
const SILVER = {
  outline: "#7b89a6",
  cursorOutline: "#1b2f73",
  barb: "#66758f",
  wide: [
    [0, "#f0f2f5"],
    [0.14, "#d0d4db"],
    [0.36, "#ffffff"],
    [0.5, "#f6f7f9"],
    [0.66, "#c5cad3"],
    [0.8, "#eceef2"],
    [0.93, "#b3b9c5"],
    [1, "#aab8d6"],
  ],
  narrow: [
    [0, "#99a1b0"],
    [0.25, "#c6cbd5"],
    [0.55, "#f5f6f8"],
    [0.8, "#b8bec9"],
    [1, "#a7b2cb"],
  ],
  metal: [
    [0, "#48556c"],
    [0.13, "#c5cfde"],
    [0.29, "#ffffff"],
    [0.45, "#76839b"],
    [0.57, "#a9b5c9"],
    [0.77, "#f6f8fb"],
    [0.91, "#93a1b8"],
    [1, "#4f5c74"],
  ],
} as const;

const escape = (text: string) =>
  text.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c] ?? c,
  );

/**
 * The Master agent's feather pen as SVG markup: a white-silver feather on a
 * silver nib dipped in Hyper blue. It fills the box it is put in; the nib's
 * tip is at `QUILL_TIP` of that box. Its shapes come from `geometry.ts`.
 */
export function quillSvg({
  detail = "full",
  shine = false,
  shadow = true,
  ink = "#1447e6",
  title,
  id,
}: QuillSvgOptions) {
  const s = QUILL_SHAPES[detail];
  const small = detail === "cursor";
  const safeInk = escape(ink);
  const silhouette = [s.wide, s.narrow, s.shaft, s.band, ...s.rings, s.nib];
  const all = silhouette.map((d) => `<path d="${d}"/>`).join("");

  const gradient = (
    key: string,
    [[x1, y1], [x2, y2]]: number[][],
    stops: string,
  ) =>
    `<linearGradient id="${id}${key}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops}</linearGradient>`;
  const stops = (list: readonly (readonly [number, string])[]) =>
    list
      .map(
        ([offset, color]) => `<stop offset="${offset}" stop-color="${color}"/>`,
      )
      .join("");
  const fill = (key: string) => `url(#${id}${key})`;
  const edge = small
    ? ""
    : ` stroke="#3b475e" stroke-width="0.6" stroke-linejoin="round"`;

  const defs = [
    gradient("w", s.acrossWide, stops(SILVER.wide)),
    gradient("n", s.acrossNarrow, stops(SILVER.narrow)),
    gradient("m", s.metal, stops(SILVER.metal)),
    // Along the feather: blue in its base, light at its tip.
    gradient(
      "l",
      s.lengthwise,
      `<stop offset="0" stop-color="#4f76d0" stop-opacity="0.26"/><stop offset="0.22" stop-color="#8fabe6" stop-opacity="0.06"/><stop offset="0.5" stop-color="#ffffff" stop-opacity="0"/><stop offset="1" stop-color="#9db3e6" stop-opacity="0.1"/>`,
    ),
    gradient(
      "s",
      s.lengthwise,
      `<stop offset="0" stop-color="#c3cddd"/><stop offset="0.45" stop-color="#f3f6fa"/><stop offset="1" stop-color="#ffffff"/>`,
    ),
    gradient(
      "i",
      s.inkLine,
      `<stop offset="0" stop-color="#081f6b"/><stop offset="0.55" stop-color="${safeInk}"/><stop offset="1" stop-color="${safeInk}" stop-opacity="0.85"/>`,
    ),
    `<clipPath id="${id}cw"><path d="${s.wide}"/></clipPath>`,
    `<clipPath id="${id}cn"><path d="${s.narrow}"/></clipPath>`,
    shine
      ? `<clipPath id="${id}ca">${all}</clipPath><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="0.5" stop-color="#ffffff" stop-opacity="0.9"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient>`
      : "",
  ].join("");

  // A shadow without a blur filter: Safari redraws blurs unevenly under
  // anything that moves, and this pen moves.
  const shade = shadow
    ? `<g fill="#0b2a78" stroke="#0b2a78" stroke-linejoin="round" transform="${
        small ? "translate(4 8)" : "translate(5 10)"
      }">${(small ? [0, 8] : [0, 3, 6, 9, 12, 16])
        .map(
          (width) =>
            `<g opacity="${small ? 0.09 : 0.017}" stroke-width="${width}">${all}</g>`,
        )
        .join("")}</g>`
    : "";

  // At pointer size, a dark edge keeps the white pen readable on any
  // background.
  const darkEdge = small
    ? `<g fill="${SILVER.cursorOutline}" stroke="${SILVER.cursorOutline}" stroke-width="8" stroke-linejoin="round">${all}</g>`
    : "";

  // The feather's narrow side, in the shade of the fold.
  const narrow = [
    `<path d="${s.narrow}" fill="${fill("n")}"/>`,
    `<path d="${s.narrow}" fill="${fill("l")}"/>`,
    `<g clip-path="${fill("cn")}">`,
    small
      ? ""
      : `<path d="${s.narrowSheen}" stroke="#ffffff" stroke-opacity="0.55" stroke-width="3.4" stroke-linecap="round"/>`,
    `<path d="${s.narrowBarbs}" stroke="${SILVER.barb}" stroke-opacity="${
      small ? 0.55 : 0.42
    }" stroke-width="${small ? 2.4 : 0.5}" stroke-linecap="round"/>`,
    `</g>`,
  ].join("");

  // Its wide side, in the light.
  const wide = [
    `<path d="${s.wide}" fill="${fill("w")}"/>`,
    `<path d="${s.wide}" fill="${fill("l")}"/>`,
    `<g clip-path="${fill("cw")}">`,
    small
      ? ""
      : `<path d="${s.wideShade}" stroke="#76839b" stroke-opacity="0.16" stroke-width="6" stroke-linecap="round"/><path d="${s.wideSheen}" stroke="#ffffff" stroke-opacity="0.5" stroke-width="7" stroke-linecap="round"/><path d="${s.wideSheen}" stroke="#ffffff" stroke-opacity="0.85" stroke-width="2.6" stroke-linecap="round"/>`,
    `<path d="${s.wideBarbs}" stroke="${SILVER.barb}" stroke-opacity="${
      small ? 0.5 : 0.36
    }" stroke-width="${small ? 2.4 : 0.5}" stroke-linecap="round"/>`,
    small
      ? ""
      : `<path d="${s.wideRim}" stroke="#ffffff" stroke-opacity="0.9" stroke-width="1.3" stroke-linecap="round"/>`,
    `</g>`,
  ].join("");

  const outlines = small
    ? ""
    : `<path d="${s.narrow}" stroke="${SILVER.outline}" stroke-width="0.9" stroke-linejoin="round"/><path d="${s.wide}" stroke="${SILVER.outline}" stroke-width="0.9" stroke-linejoin="round"/><path d="${s.wisps}" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round"/><path d="${s.wisps}" stroke="#7f93b8" stroke-width="0.7" stroke-linecap="round"/>`;

  const shaft = [
    `<path d="${s.shaft}" fill="${fill("s")}"${
      small
        ? ""
        : ` stroke="#7187b0" stroke-width="0.7" stroke-linejoin="round"`
    }/>`,
    small
      ? ""
      : `<path d="${s.shaftGlint}" stroke="#ffffff" stroke-width="0.9" stroke-linecap="round"/>`,
  ].join("");

  // The silver: the nib, and the band that holds it.
  const metal = [
    `<path d="${s.nib}" fill="${fill("m")}"${edge}/>`,
    `<path d="${s.ink}" fill="${fill("i")}"/>`,
    `<path d="${s.slit}" stroke="#27324a" stroke-width="${
      small ? 1.6 : 0.6
    }" stroke-linecap="round"/>`,
    `<circle cx="${s.hole.cx}" cy="${s.hole.cy}" r="${s.hole.r}" fill="#27324a"/>`,
    small
      ? ""
      : `<path d="${s.nibGlint}" stroke="#ffffff" stroke-opacity="0.9" stroke-width="0.7" stroke-linecap="round"/>`,
    `<path d="${s.band}" fill="${fill("m")}"${edge}/>`,
    small
      ? ""
      : `<path d="${s.bandLines}" stroke="#3b475e" stroke-opacity="0.35" stroke-width="0.5"/>`,
    ...s.rings.map((d) => `<path d="${d}" fill="${fill("m")}"${edge}/>`),
  ].join("");

  const light = shine
    ? `<g clip-path="${fill("ca")}"><style>@keyframes ${id}k{0%,58%{transform:translate(-48px,304px) rotate(-45deg)}100%{transform:translate(307px,-45px) rotate(-45deg)}}@media (prefers-reduced-motion:reduce){.${id}k{animation:none!important;opacity:0}}</style><rect class="${id}k" x="-40" y="-200" width="80" height="400" fill="${fill(
        "g",
      )}" style="transform-box:view-box;transform-origin:0 0;animation:${id}k 5.5s cubic-bezier(.4,0,.2,1) infinite"/></g>`
    : "";

  const label = title
    ? ` role="img" aria-label="${escape(title)}"`
    : ` aria-hidden="true"`;
  // direction: the pen is an object, so it never mirrors in right-to-left
  // pages.
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${VIEW} ${VIEW}" width="100%" height="100%" fill="none" direction="ltr" style="display:block;overflow:visible"${label}><defs>${defs}</defs>${shade}${darkEdge}${narrow}${wide}${outlines}${shaft}${metal}${light}</svg>`;
}
