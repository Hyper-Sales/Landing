import Image from "next/image";
import Link from "next/link";

import type { MDXComponents } from "mdx/types";

import { BarChart } from "./BarChart";
import { Callout } from "./Callout";
import { CodeBlock } from "./CodeBlock";
import { CompareTable } from "./CompareTable";
import { ComparisonPanels } from "./ComparisonPanels";
import { Figure, FigRef } from "./Figure";
import { FlowDiagram } from "./FlowDiagram";
import { LineChart } from "./LineChart";
import { StatCallout } from "./StatCallout";
import { Transcript } from "./Transcript";

/** Everything a post can reach for without importing anything. */
export const mdxComponents: MDXComponents = {
  Figure,
  FigRef,
  BarChart,
  LineChart,
  FlowDiagram,
  StatCallout,
  Callout,
  CompareTable,
  Transcript,
  ComparisonPanels,

  pre: CodeBlock as MDXComponents["pre"],

  a: ({ href = "", children, ...rest }) => {
    const external = /^https?:\/\//.test(href);
    if (external) {
      return (
        <a href={href} target="_blank" rel="noreferrer noopener" {...rest}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} {...rest}>
        {children}
      </Link>
    );
  },

  img: ({ src, alt = "", ...rest }) => {
    if (typeof src !== "string") return null;
    return (
      <span className="not-prose my-8 block">
        <Image
          src={src}
          alt={alt}
          width={1280}
          height={720}
          sizes="(max-width: 768px) 100vw, 700px"
          className="h-auto w-full rounded-xl border border-border"
          {...(rest as Record<string, unknown>)}
        />
      </span>
    );
  },

  /* Plain markdown tables get the same chrome as CompareTable. */
  table: ({ children, ...rest }) => (
    <div className="not-prose my-8 overflow-x-auto rounded-xl border border-border">
      <table
        className="w-full border-collapse font-sans text-[13.5px]"
        {...rest}
      >
        {children}
      </table>
    </div>
  ),
  th: ({ children, ...rest }) => (
    <th
      className="border-b border-foreground/15 px-4 py-2.5 text-start font-medium tracking-tight text-foreground"
      {...rest}
    >
      {children}
    </th>
  ),
  td: ({ children, ...rest }) => (
    <td
      className="border-b border-border px-4 py-2.5 text-prose-body"
      {...rest}
    >
      {children}
    </td>
  ),
};
