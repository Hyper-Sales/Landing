import { useLocale, useTranslations } from "next-intl";

import { jsxText } from "@/i18n/jsx-text";
import { cn } from "@/lib/utils";

// Log-scale time axis from 1 second to 1 week. Matenix reported "seconds, not
// days", not exact times, so each row is drawn as a range (an order of
// magnitude) rather than a point that would imply a measured value.
const SECOND = 1;
const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const WEEK = 7 * DAY;

const position = (seconds: number) =>
  (Math.log10(seconds) / Math.log10(WEEK)) * 100;

// The ticks' and rows' words are in messages/<locale>/Stories.json, in this
// order.
const TICK_AT = [SECOND, MINUTE, HOUR, DAY, WEEK];

const ROW_RANGES = [
  { from: DAY, to: WEEK, accent: false },
  { from: SECOND, to: MINUTE, accent: true },
];

export function TimeToContactChart() {
  const t = useTranslations("Stories.timeToContact");
  // In Hebrew the axis runs from the right, so each bar starts beside its
  // label.
  const rtl = useLocale() === "he";
  const side = rtl ? "right" : "left";
  const tickLabels: string[] = t.raw("ticks");
  const rowWords: { label: string; value: string; range: string }[] =
    t.raw("rows");
  const TICKS = TICK_AT.map((at, i) => ({ label: tickLabels[i], at }));
  const ROWS = ROW_RANGES.map((row, i) => ({ ...rowWords[i], ...row }));
  return (
    <figure className="rounded-2xl border border-stone-200 p-6 md:p-8">
      <figcaption>
        <p className="font-medium tracking-tight text-black">{t("title")}</p>
        <p className="mt-1 text-sm text-stone-500">{t("subtitle")}</p>
      </figcaption>

      <div aria-hidden className="mt-8">
        <div className="space-y-5">
          {ROWS.map((row) => (
            <div
              key={row.label}
              className="grid items-center gap-2 sm:grid-cols-[8rem_1fr] sm:gap-4"
            >
              <p className="flex items-baseline gap-2 sm:block">
                <span className="text-sm text-stone-500 sm:block">
                  {row.label}
                </span>
                <span className="text-lg font-medium tracking-tight text-black sm:block">
                  {row.value}
                </span>
              </p>
              <div className="relative h-8">
                {/* Gridlines at each tick */}
                {TICKS.map((tick) => (
                  <span
                    key={tick.label}
                    className="absolute inset-y-0 w-px bg-stone-200"
                    style={{ [side]: `${position(tick.at)}%` }}
                  />
                ))}
                <span
                  title={t("barTitle", { label: row.label, range: row.range })}
                  className={cn(
                    "absolute top-1/2 h-3 -translate-y-1/2 rounded-[4px]",
                    row.accent ? "bg-blue-700" : "bg-stone-400",
                  )}
                  style={{
                    [side]: `${position(row.from)}%`,
                    width: `${position(row.to) - position(row.from)}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* X axis */}
        <div className="mt-2 grid sm:grid-cols-[8rem_1fr] sm:gap-4">
          <span className="hidden sm:block" />
          <div className="relative h-5 text-xs text-stone-500 tabular-nums">
            {/* The last tick (1 week) is the axis end, named in the caption;
                its label would collide with "1 day". */}
            {TICKS.slice(0, -1).map((tick, index) => (
              <span
                key={tick.label}
                className={cn(
                  "absolute top-0 whitespace-nowrap",
                  index === 0
                    ? "translate-x-0"
                    : rtl
                      ? "translate-x-1/2"
                      : "-translate-x-1/2",
                )}
                style={{ [side]: `${position(tick.at)}%` }}
              >
                {tick.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Table view of the same data. The wrapper hides it: a table ignores
          the 1px size sr-only gives it and would widen the page. */}
      <div className="sr-only">
        <table>
          <caption>{t("tableCaption")}</caption>
          <thead>
            <tr>
              <th scope="col">{t("period")}</th>
              <th scope="col">{t("timeToFirstCall")}</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                <td>
                  {jsxText((v) => t.rich("cell", v), {
                    value: row.value,
                    range: row.range,
                  })}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
