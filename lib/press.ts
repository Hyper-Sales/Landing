import fs from "node:fs";
import path from "node:path";

import { clientEnv } from "./env";

/** Where press enquiries go. */
export const PRESS_EMAIL = clientEnv.NEXT_PUBLIC_PRESS_MAIL;

/** Labels in messages/<locale>/Press.json (`files`). */
export type FileKind = "png" | "svg" | "squarePng" | "squareSvg";

export type PressFile = {
  label: FileKind;
  href: string;
};

/** Each asset's title and usage are in messages/<locale>/Press.json
 *  (`assets.<id>`). */
export type AssetId =
  | "logo"
  | "app-icon"
  | "monochrome-inverted"
  | "monochrome"
  | "banner-gradient"
  | "banner-dark";

export type PressAsset = {
  id: AssetId;
  preview: string;
  /** Background the preview sits on. Match what the asset is designed for. */
  surface: "light" | "dark" | "brand";
  files: PressFile[];
};

export type Backer = { name: string; src: string; href?: string };
/** Title and alt text in messages/<locale>/Press.json (`media.<id>`). */
export type MediaItem = {
  id: "founders";
  src: string;
  width: number;
  height: number;
};

const L = "/press/logos";
const B = "/press/banners";

/**
 * Each tight-cropped mark is paired with its square-canvas variant (the
 * "-small" files) in one card, rather than eight near-identical cards.
 */
export const LOGOS: PressAsset[] = [
  {
    id: "logo",
    preview: `${L}/hyper-logo.svg`,
    surface: "brand",
    files: [
      { label: "png", href: `${L}/hyper-logo.png` },
      { label: "svg", href: `${L}/hyper-logo.svg` },
      { label: "squarePng", href: `${L}/hyper-logo-small.png` },
      { label: "squareSvg", href: `${L}/hyper-logo-small.svg` },
    ],
  },
  {
    // Same labels as the other cards so the buttons fit one row. Here
    // "Square" means square corners rather than a square canvas.
    id: "app-icon",
    preview: `${L}/hyper-logo-square.svg`,
    surface: "light",
    files: [
      { label: "png", href: `${L}/hyper-logo-square.png` },
      { label: "svg", href: `${L}/hyper-logo-square.svg` },
      { label: "squarePng", href: `${L}/hyper-logo-background.png` },
      { label: "squareSvg", href: `${L}/hyper-logo-background.svg` },
    ],
  },
  {
    id: "monochrome-inverted",
    preview: `${L}/hyper-logo-monochrome-inverted.svg`,
    surface: "dark",
    files: [
      { label: "png", href: `${L}/hyper-logo-monochrome-inverted.png` },
      { label: "svg", href: `${L}/hyper-logo-monochrome-inverted.svg` },
      {
        label: "squarePng",
        href: `${L}/hyper-logo-monochrome-inverted-small.png`,
      },
      {
        label: "squareSvg",
        href: `${L}/hyper-logo-monochrome-inverted-small.svg`,
      },
    ],
  },
  {
    id: "monochrome",
    preview: `${L}/hyper-logo-monochrome.svg`,
    surface: "light",
    files: [
      { label: "png", href: `${L}/hyper-logo-monochrome.png` },
      { label: "svg", href: `${L}/hyper-logo-monochrome.svg` },
      { label: "squarePng", href: `${L}/hyper-logo-monochrome-small.png` },
      { label: "squareSvg", href: `${L}/hyper-logo-monochrome-small.svg` },
    ],
  },
];

export const BANNERS: PressAsset[] = [
  {
    id: "banner-gradient",
    preview: `${B}/hyper-banner-gradient.png`,
    surface: "light",
    files: [{ label: "png", href: `${B}/hyper-banner-gradient.png` }],
  },
  {
    // White wordmark on a transparent background, so it previews on dark.
    id: "banner-dark",
    preview: `${B}/hyper-banner-dark.png`,
    surface: "dark",
    files: [{ label: "png", href: `${B}/hyper-banner-dark.png` }],
  },
];

/**
 * Investors, partners or customers cleared to be shown publicly. The
 * section is hidden while this is empty. Never fill it with logos that
 * have not been approved.
 */
export const BACKERS: Backer[] = [];

/**
 * Founder and team photography, above the contact box. Full resolution,
 * re-encoded so no camera metadata (GPS location, device) ships with it.
 */
export const MEDIA: MediaItem[] = [
  {
    id: "founders",
    src: "/press/media/hyper-founders.jpg",
    width: 4540,
    height: 3671,
  },
];

/** Human-readable size of a file under /public, e.g. "3 KB". */
export function fileSize(href: string): string | null {
  try {
    const bytes = fs.statSync(path.join(process.cwd(), "public", href)).size;
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  } catch {
    return null;
  }
}
