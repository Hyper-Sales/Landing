import { Fragment, isValidElement, type ReactNode } from "react";

type Tag = (chunks: ReactNode) => ReactNode;
type Values = Record<string, ReactNode | Tag>;

/** Marks what a tag rendered, so the spaces beside it can be found. */
function Tagged({ children }: { children: ReactNode }) {
  return children;
}

const isTag = (node: unknown) => isValidElement(node) && node.type === Tagged;

/**
 * Renders a message the way the same sentence written in JSX did: each
 * value is a text node of its own ("Step " | "1"), and so is a space
 * beside a tag ("in our" | " " | <a>). The browser shapes every text node
 * on its own, so a sentence split differently can render a pixel apart;
 * this keeps the English pages exactly as they were before their words
 * moved into messages/.
 *
 *   jsxText((v) => t.rich("faq.more", v), { link: (chunks) => <Link…/> })
 */
export function jsxText(
  rich: (values: never) => ReactNode,
  values: Values = {},
): ReactNode {
  const wrapped: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(values)) {
    wrapped[key] =
      typeof value === "function" ? (
        (chunks: ReactNode) => <Tagged>{(value as Tag)(chunks)}</Tagged>
      ) : (
        <Fragment key={key}>{value}</Fragment>
      );
  }
  const result = rich(wrapped as never);
  const parts: ReactNode[] = Array.isArray(result) ? result : [result];

  const out: ReactNode[] = [];
  parts.forEach((part, i) => {
    if (typeof part !== "string") {
      out.push(part);
      return;
    }
    let text = part;
    const lead = isTag(parts[i - 1]) && text.startsWith(" ");
    if (lead) text = text.slice(1);
    const trail = isTag(parts[i + 1]) && text.endsWith(" ");
    if (trail) text = text.slice(0, -1);
    if (lead) out.push(" ");
    if (text) out.push(text);
    if (trail) out.push(" ");
  });
  return out.map((node, i) => <Fragment key={i}>{node}</Fragment>);
}
