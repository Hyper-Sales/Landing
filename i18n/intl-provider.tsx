"use client";

/**
 * next-intl's provider itself. Given its locale, messages and time zone it
 * reads nothing from the request, unlike the server wrapper that
 * `NextIntlClientProvider` resolves to in a Server Component.
 */
export { NextIntlClientProvider as IntlProvider } from "next-intl";
