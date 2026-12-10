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
      {/* Physical right: code is always LTR, so end-* would cover line 1 in Hebrew. */}
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? t("copied") : t("copy")}
        className="absolute top-2.5 right-2.5 z-10 flex size-7 items-center justify-center rounded-md border border-border bg-white text-prose-muted opacity-100 transition-all hover:text-foreground focus-visible:opacity-100 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100"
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
