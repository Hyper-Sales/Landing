import { SiteDocument, siteChrome } from "./[locale]/site-document";
import { NotFoundContent } from "./not-found-content";
import { pickMessages } from "@/i18n/client-messages";
import { routing } from "@/i18n/routing";
import messages from "@/messages/en";

/**
 * Addresses no page matches: the site's 404 inside the site's layout, in
 * English. Next renders this with every page, so it must neither read nor
 * set the request's language (either would change every page: dynamic, or
 * in the wrong language); everything here gets English explicitly. A
 * notFound() from a page is shown by app/[locale]/not-found.tsx instead.
 */
export default async function RootNotFound() {
  const locale = routing.defaultLocale;
  return (
    <SiteDocument
      locale={locale}
      messages={pickMessages(messages, ["NotFound"])}
      {...await siteChrome(locale)}
    >
      <NotFoundContent />
    </SiteDocument>
  );
}
