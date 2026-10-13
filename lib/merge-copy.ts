/**
 * Puts a data file's words back into its layout. Long nested data (the drawn
 * workflows, each solution page's content) keeps everything but words in
 * code, and its words in messages/<locale>/, in the same shape: the same
 * keys, and arrays in the same order. Where both have something at the same
 * place, the words win.
 */
export function mergeCopy<T>(layout: unknown, copy: unknown): T {
  return merge(layout, copy) as T;
}

function merge(layout: unknown, copy: unknown): unknown {
  if (copy === undefined || copy === null) return layout;
  if (layout === undefined || layout === null) return copy;
  if (Array.isArray(layout) && Array.isArray(copy)) {
    return Array.from(
      { length: Math.max(layout.length, copy.length) },
      (_, i) => merge(layout[i], copy[i]),
    );
  }
  if (isRecord(layout) && isRecord(copy)) {
    const out: Record<string, unknown> = { ...layout };
    for (const [key, value] of Object.entries(copy)) {
      out[key] = merge(layout[key], value);
    }
    return out;
  }
  return copy;
}

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);
