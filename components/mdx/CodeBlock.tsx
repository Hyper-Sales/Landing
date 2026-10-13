"use client";

import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

import { Check, Copy } from "lucide-react";

/**
 * Wraps the <pre> that rehype-pretty-code emits and adds a copy button,
 * matching the reference's code-block affordance.
 */
export function CodeBlock(props: React.HTMLAttributes<HTMLPreElement>) {
  const t = useTranslations("Mdx.code");
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    const text = ref.current?.innerText ?? "";
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable (insecure context) — leave the button idle */
    }
  };

  return (
    <div className="group relative my-6">
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? t("copied") : t("copy")}
        className="absolute end-2.5 top-2.5 z-10 flex size-7 items-center justify-center rounded-md border border-border bg-white text-prose-muted opacity-0 transition-all group-hover:opacity-100 hover:text-foreground focus-visible:opacity-100"
      >
        {copied ? (
          <Check className="size-3.5 text-emerald-600" aria-hidden="true" />
        ) : (
          <Copy className="size-3.5" aria-hidden="true" />
        )}
      </button>
      <pre ref={ref} {...props} />
    </div>
  );
}
