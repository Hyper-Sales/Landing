import * as runtime from "react/jsx-runtime";

import { evaluate } from "@mdx-js/mdx";

import { mdxComponents } from "@/components/mdx";
import { mdxOptions } from "@/lib/mdx-options";

/**
 * Compiles and renders a post body on the server.
 *
 * Uses @mdx-js/mdx's own evaluate rather than next-mdx-remote: the
 * latter re-evaluates the compiled module through `new Function` with
 * a bundled jsx-runtime shim, which silently drops component props on
 * React 19.
 */
export async function MdxContent({ source }: { source: string }) {
  const { default: Content } = await evaluate(source, {
    ...runtime,
    development: false,
    ...mdxOptions,
  });

  return <Content components={mdxComponents} />;
}
