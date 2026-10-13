import Image from "next/image";

import { cn } from "@/lib/utils";

/** Deterministic hue pair per slug, so a post's generated cover is
 *  stable across builds but the grid still looks varied. */
const PALETTES = [
  ["#0d3897", "#3997d3"],
  ["#262262", "#1447e6"],
  ["#1937a0", "#40a9ff"],
  ["#1447e6", "#7fc4ff"],
  ["#0d3897", "#2a3890"],
  ["#1a2e7a", "#3997d3"],
] as const;

function hash(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return Math.abs(h);
}

type PostCoverProps = {
  slug: string;
  title: string;
  cover?: string;
  alt?: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function PostCover({
  slug,
  title,
  cover,
  alt,
  className,
  priority,
  sizes = "(max-width: 768px) 100vw, 33vw",
}: PostCoverProps) {
  if (cover) {
    return (
      <div className={cn("relative overflow-hidden bg-surface-alt", className)}>
        <Image
          src={cover}
          alt={alt ?? title}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const [from, to] = PALETTES[hash(slug) % PALETTES.length];
  const angle = 115 + (hash(slug + "a") % 60);

  return (
    <div
      role="img"
      aria-label={alt ?? title}
      className={cn("relative overflow-hidden", className)}
      style={{ background: `linear-gradient(${angle}deg, ${from}, ${to})` }}
    >
      {/* Dot field, masked out toward the bottom — the landing site's
          DotPattern treatment reduced to plain CSS. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.9) 1px, transparent 0)",
          backgroundSize: "16px 16px",
          maskImage: "linear-gradient(to bottom, white 15%, transparent 85%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, white 15%, transparent 85%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute -right-1/4 -bottom-1/3 h-[120%] w-[80%] rounded-full opacity-30 blur-3xl"
        style={{ background: "rgba(255,255,255,0.55)" }}
      />
    </div>
  );
}
