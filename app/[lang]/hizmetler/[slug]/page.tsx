import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Assessment } from "@/components/assessment";
import { CtaBand } from "@/components/cards";
import { Icon, JsonLd, PageTitle } from "@/components/ui";
import { getPage } from "@/lib/dictionaries";
import { pageMetadata, paths, servicePath, serviceSlugs, siteUrl, type ServiceSlug } from "@/lib/site";

type Props = PageProps<"/[lang]/hizmetler/[slug]">;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

async function getService(params: Props["params"]) {
  const { slug } = await params;
  const { lang, t } = await getPage(params);
  if (!(serviceSlugs as readonly string[]).includes(slug)) notFound();
  return { lang, t, slug: slug as ServiceSlug, service: t.services.items[slug as ServiceSlug] };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug, service } = await getService(params);
  return pageMetadata(lang, servicePath(slug), service.meta);
}

export default async function ServicePage({ params }: Props) {
  const { lang, t, slug, service } = await getService(params);

  return (
    <>
      <div className="page-container">
        <Link href={`/${lang}${paths.services}`} className="mt-2 inline-flex min-h-11 items-center gap-2 text-small text-brand-dark hover:underline">
          <span aria-hidden="true">←</span>
          {t.services.back}
        </Link>
        <div className="flex items-start gap-5 lg:gap-8">
          <Icon name={service.icon} size={72} className="mt-7 max-md:size-12 lg:mt-5" />
          <PageTitle title={service.name} lead={service.text} />
        </div>

        {slug === "ai-on-degerlendirme" && <Assessment lang={lang} t={t} />}

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-x-gutter">
          <section className="lg:col-span-6">
            <h2 className="text-2xl font-semibold lg:text-h2">{t.services.includesTitle}</h2>
            <ul className="mt-5 grid gap-4">
              {service.includes.map((item) => (
                <li key={item} className="flex gap-3">
                  <Icon name="certified" size={24} />
                  {item}
                </li>
              ))}
            </ul>
          </section>
          <section className="lg:col-span-6">
            <h2 className="text-2xl font-semibold lg:text-h2">{t.services.stepsTitle}</h2>
            <ol className="mt-5 grid gap-4">
              {service.steps.map((step, i) => (
                <li key={step.title} className="card reveal flex gap-4 p-4">
                  <span aria-hidden="true" className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-mint font-heading font-semibold text-brand-dark">{i + 1}</span>
                  <div>
                    <h3 className="text-lg font-medium">{step.title}</h3>
                    <p className="mt-1 text-small text-body">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
      <CtaBand lang={lang} t={t} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.name,
          description: service.meta.description,
          url: `${siteUrl}/${lang}${servicePath(slug)}`,
          provider: { "@id": `${siteUrl}/#clinic` },
        }}
      />
    </>
  );
}
