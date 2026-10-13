import { NextIntlClientProvider, type Messages } from "next-intl";
import { getMessages } from "next-intl/server";

type Namespace = keyof Messages;

/** What the header, footer and other parts on every page need. */
const GLOBAL_NAMESPACES: Namespace[] = [
  "Announcement",
  "Common",
  "Footer",
  "Header",
  "Navigation",
  "Products",
  "Solutions",
  "Ui",
];

/** The namespaces in `messages` that client components on every page need, plus `extra`. */
export const pickMessages = (
  messages: Messages,
  extra: Namespace[] = [],
): Partial<Messages> =>
  Object.fromEntries(
    [...GLOBAL_NAMESPACES, ...extra].map((ns) => [ns, messages[ns]]),
  );

/**
 * Hands client components the messages they read. Only the namespaces a
 * page uses go to the browser, not the whole site's copy: the root layout
 * sends the global ones, and a page adds its own around its content.
 */
export async function ClientMessages({
  namespaces = [],
  children,
}: {
  namespaces?: Namespace[];
  children: React.ReactNode;
}) {
  return (
    <NextIntlClientProvider
      messages={pickMessages(await getMessages(), namespaces)}
    >
      {children}
    </NextIntlClientProvider>
  );
}
