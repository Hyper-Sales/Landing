import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

import type { PluggableList } from "unified";

/** Shared remark/rehype pipeline for every post. */
export const mdxOptions: {
  remarkPlugins: PluggableList;
  rehypePlugins: PluggableList;
} = {
  remarkPlugins: [remarkGfm],
  rehypePlugins: [
    rehypeSlug,
    [
      rehypeAutolinkHeadings,
      { behavior: "wrap", properties: { className: ["heading-anchor"] } },
    ],
    [rehypePrettyCode, { theme: "github-light", keepBackground: false }],
  ],
};
