import { plainText } from "@/lib/seo";

/** Structured data as JSON, its text without Hebrew's invisible marks. */
export const jsonLdText = (data: object) =>
  JSON.stringify(data, (_, value) =>
    typeof value === "string" ? plainText(value) : value,
  );

/**
 * Structured data for search engines. `<` is escaped so text in the data
 * can never close the script tag.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: jsonLdText(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
