import { Quote } from "lucide-react";
import Image from "next/image";

import { cn } from "@/lib/utils";

import type { NavFeatureArt } from "@/lib/navigation";

// Real endpoints from https://api.hyper-sales.com/openapi.json.
const ENDPOINTS = [
  ["GET", "/v1/agents"],
  ["POST", "/v1/agents"],
  ["GET", "/v1/contacts"],
] as const;

/** Brand-gradient tile, in the blues of the "Hyper" card in the features grid. */
function Tile({ children }: { children: React.ReactNode }) {
  return (
    <div
      aria-hidden
      className="relative h-36 overflow-hidden rounded-xl bg-[linear-gradient(140deg,#44b4ff_0%,#2563eb_45%,#1a0d8a_100%)] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
    >
      <div className="absolute -start-12 -top-12 size-40 rounded-full bg-white/25 blur-2xl" />
      <div className="relative h-full p-4">{children}</div>
    </div>
  );
}

function TextLines() {
  return (
    <div className="space-y-1.5">
      <div className="h-1.5 w-28 rounded-full bg-white/70" />
      <div className="h-1.5 w-20 rounded-full bg-white/45" />
    </div>
  );
}

export function FeatureArt({ art }: { art: NavFeatureArt }) {
  if (art === "api") {
    return (
      <Tile>
        <div className="rounded-lg bg-[#0b1033]/45 p-3 font-mono text-[10px] leading-[1.8] text-white/90 backdrop-blur-sm">
          {ENDPOINTS.map(([method, path]) => (
            <div key={method + path} className="flex gap-2 whitespace-nowrap">
              <span
                className={cn(
                  "w-7",
                  method === "GET" ? "text-sky-200" : "text-emerald-200",
                )}
              >
                {method}
              </span>
              {path}
            </div>
          ))}
        </div>
      </Tile>
    );
  }

  // "stories": an abstract testimonial.
  return (
    <Tile>
      <Quote className="size-6 fill-white/90 text-white/90" />
      <div className="mt-3">
        <TextLines />
      </div>
      <div className="absolute start-4 bottom-4 flex -space-x-2">
        {["bg-sky-200", "bg-blue-300", "bg-indigo-300"].map((color) => (
          <span
            key={color}
            className={cn(
              "size-6 rounded-full border-2 border-white/80",
              color,
            )}
          />
        ))}
      </div>
    </Tile>
  );
}

/** The featured post's own cover, cropped to the tile. */
export function CoverTile({ src }: { src: string }) {
  return (
    <div
      aria-hidden
      className="relative h-36 overflow-hidden rounded-xl bg-stone-200 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
    >
      <Image src={src} alt="" fill sizes="192px" className="object-cover" />
    </div>
  );
}

/** Drawn cover for a featured post without its own: its category and the Hyper mark. */
export function PostArt({ category }: { category: string }) {
  return (
    <Tile>
      <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px] font-medium tracking-wide text-white uppercase">
        {category}
      </span>
      <div className="absolute start-4 bottom-4">
        <TextLines />
      </div>
      <span className="absolute end-4 bottom-4 flex size-7 items-center justify-center rounded-md bg-[#262262]">
        <Image src="/images/logos/logo.svg" alt="" width={14} height={17} />
      </span>
    </Tile>
  );
}
