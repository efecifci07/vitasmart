import type { Metadata } from "next";
import { CtaBand } from "@/components/cards";
import { JsonLd, PageTitle } from "@/components/ui";
import { getPage } from "@/lib/dictionaries";
import { pageMetadata, paths } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/hasta-rehberi">): Promise<Metadata> {
  const { lang, t } = await getPage(params);
  return pageMetadata(lang, paths.guide, t.guide.meta);
}

export default async function GuidePage({ params }: PageProps<"/[lang]/hasta-rehberi">) {
  const { lang, t } = await getPage(params);

  return (
    <>
      <div className="page-container">
        <PageTitle title={t.guide.title} lead={t.guide.lead} />
        <div className="mt-8 grid max-w-3xl gap-3 lg:mt-12">
          {t.guide.items.map((item) => (
            <details key={item.q} className="card group px-5">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-heading font-medium [&::-webkit-details-marker]:hidden">
                <h2>{item.q}</h2>
                <span aria-hidden="true" className="text-2xl text-brand transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="pb-5 leading-normal text-body">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <CtaBand lang={lang} t={t} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: t.guide.items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
    </>
  );
}
