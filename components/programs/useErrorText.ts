import { useTranslations } from "next-intl";

/**
 * Turns a field error from the server ("required", "tooLong:100") into its
 * message in the visitor's language (Programs.json, `errors`).
 */
export function useErrorText() {
  const t = useTranslations("Programs.errors");
  return (code?: string) => {
    if (!code) return undefined;
    const [key, max] = code.split(":");
    // A string, so the number is not formatted ("1000", not "1,000").
    return t(key as "required", { max: max ?? "" });
  };
}
