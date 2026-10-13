import { useTranslations } from "next-intl";

import Footer from "@/components/Footer";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("NotFound");
  return (
    <div className="flex min-h-screen flex-col">
      <main className="editorial flex flex-1 items-center bg-white pt-28 pb-20 md:pt-32">
        <div className="page-width flex min-h-[50vh] flex-col items-center justify-center text-center">
          <p className="font-sans text-sm tracking-tight text-brand-blue">
            404
          </p>
          <h1 className="mt-3 font-sans text-4xl font-medium tracking-tighter">
            {t("title")}
          </h1>
          <p className="mt-3 text-prose-muted">{t("body")}</p>
          <Link
            href="/"
            className="mt-8 rounded-full bg-brand-blue px-6 py-3 font-sans text-[15px] font-medium text-white no-underline transition-colors hover:bg-[var(--brand-blue-hover)]"
          >
            {t("home")}
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
