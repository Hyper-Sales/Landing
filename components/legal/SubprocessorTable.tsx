import { useMessages, useTranslations } from "next-intl";

import { subprocessors } from "@/lib/subprocessors";

/** The sub-processor list: stacked cards on phones, a table from sm up. */
export function SubprocessorTable() {
  const t = useTranslations("Subprocessors");
  const SUBPROCESSORS = subprocessors(useMessages().Subprocessors);
  return (
    <>
      <ul className="space-y-3 sm:hidden">
        {SUBPROCESSORS.map((row) => (
          <li
            key={row.name}
            className="rounded-xl border border-stone-200 p-4 text-sm"
          >
            <p className="font-medium">{row.name}</p>
            <dl className="mt-2 space-y-1 text-stone-700">
              <div>
                <dt className="inline text-stone-500">{t("purposeLabel")}</dt>
                <dd className="inline">{row.purpose}</dd>
              </div>
              <div>
                <dt className="inline text-stone-500">{t("locationLabel")}</dt>
                <dd className="inline">{row.location}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <div className="hidden overflow-x-auto rounded-xl border border-stone-200 sm:block">
        <table className="w-full text-start text-sm">
          {/* Header cells get text-start themselves: a th inherits "left"
              but not "start", and centres itself otherwise. */}
          <thead className="bg-stone-50 text-stone-600">
            <tr>
              <th scope="col" className="px-4 py-3 text-start font-medium">
                {t("headers.name")}
              </th>
              <th scope="col" className="px-4 py-3 text-start font-medium">
                {t("headers.purpose")}
              </th>
              <th scope="col" className="px-4 py-3 text-start font-medium">
                {t("headers.location")}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200">
            {SUBPROCESSORS.map((row) => (
              <tr key={row.name} className="align-top">
                <td className="px-4 py-3 font-medium">{row.name}</td>
                <td className="px-4 py-3">{row.purpose}</td>
                <td className="px-4 py-3">{row.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
