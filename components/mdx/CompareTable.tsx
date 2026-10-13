import { cn } from "@/lib/utils";

type Col = {
  key: string;
  label: string;
  align?: "left" | "right" | "center";
};

type Row = Record<string, string | number> & { _highlight?: boolean };

/**
 * Benchmark-style table. Header sticks while the body scrolls, and the
 * whole thing scrolls horizontally inside its own box rather than
 * pushing the page wide. `wrap` lets cells wrap and shows every row, for
 * tables of words that must all be read on a phone.
 */
export function CompareTable({
  columns,
  rows,
  wrap,
  className,
}: {
  columns: Col[];
  rows: Row[];
  wrap?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        wrap
          ? "not-prose overflow-auto font-sans"
          : "not-prose max-h-[28rem] overflow-auto font-sans",
        className,
      )}
    >
      <table className="w-full border-collapse text-[13.5px]">
        <thead className="sticky top-0 z-10 bg-white">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={cn(
                  "border-b border-foreground/15 px-4 py-2.5 font-medium tracking-tight whitespace-nowrap text-foreground",
                  col.align === "right" && "text-end",
                  col.align === "center" && "text-center",
                  (!col.align || col.align === "left") && "text-start",
                )}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              className={cn(
                "border-b border-border last:border-0",
                row._highlight && "bg-brand-blue/[0.05]",
              )}
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={cn(
                    "px-4 py-2.5",
                    wrap ? "align-top" : "whitespace-nowrap",
                    col.align === "right" && "text-end tabular-nums",
                    col.align === "center" && "text-center tabular-nums",
                    row._highlight
                      ? "font-medium text-foreground"
                      : "text-prose-body",
                  )}
                >
                  {row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
