import { lang } from "next/root-params";
import { NotFoundArt, NotFoundContent } from "@/components/not-found-content";
import { getPage } from "@/lib/dictionaries";

export default async function NotFound() {
  const { lang: locale, t } = await getPage(Promise.resolve({ lang: (await lang()) ?? "tr" }));

  return (
    <div className="page-container py-12 lg:py-20">
      <title>{`404 | ${t.notFound.title}`}</title>
      <NotFoundArt />
      <div className="mt-8">
        <NotFoundContent lang={locale} t={t.notFound} />
      </div>
    </div>
  );
}
