// A Hebrew letter, a hyphen, then a Latin letter or digit: "ה-CRM",
// "ב-WhatsApp", "מ-150".
const PREFIX_HYPHEN = /([א-ת])-(?=[A-Za-z0-9])/g;

// A comma between Latin words or a Latin word and a number: "Salesforce,
// HubSpot", "LinkedIn, 1128". Not one inside an ICU argument such as
// "{count, plural, one {…}}".
const LATIN_COMMA = /(?<=[A-Za-z)])(?<!\{[^{}]*),(?= ?[A-Za-z0-9])/g;
const HEBREW = /[א-ת]/;

// The product's name for a workflow, תהליך עבודה, is one term: its two
// words stay on one line ("תהליך העבודה", "תהליכי עבודה").
const WORKFLOW_TERM = /(תהליך|תהליכי) (ה?עבודה)/g;

/**
 * Keeps a Hebrew prefix on its Latin word: browsers may break a line right
 * after a hyphen, leaving "ה-" at the end of one line and "CRM" on the
 * next. An invisible word joiner after the hyphen prevents that, without
 * putting invisible characters in messages/he.
 *
 * Also keeps "תהליך עבודה" on one line with a non-breaking space, and
 * lists of Latin names in order. In Hebrew text, "ה-CRM, WhatsApp" would
 * be one left-to-right run, shown as "CRM, WhatsApp" with "ה-" beside
 * WhatsApp; a right-to-left mark after the comma makes each name its own
 * run, read in turn from the right.
 */
export function joinPrefixes<T>(value: T): T {
  if (typeof value === "string") {
    const joined = value
      .replace(PREFIX_HYPHEN, "$1-⁠")
      .replace(WORKFLOW_TERM, "$1\u00a0$2");
    return (
      HEBREW.test(joined) ? joined.replace(LATIN_COMMA, ",\u200f") : joined
    ) as T;
  }
  if (Array.isArray(value)) return value.map(joinPrefixes) as T;
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([key, v]) => [key, joinPrefixes(v)]),
    ) as T;
  return value;
}
