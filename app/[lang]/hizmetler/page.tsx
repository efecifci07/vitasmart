import type { Metadata } from "next";
import { ServiceDetailCard } from "@/components/cards";
import { Icon, PageTitle } from "@/components/ui";
import { getPage } from "@/lib/dictionaries";
import { pageMetadata, paths, serviceSlugs } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/hizmetler">): Promise<Metadata> {
  const { lang, t } = await getPage(params);
  return pageMetadata(lang, paths.services, t.services.meta);
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/hizmetler">) {
  const { lang, t } = await getPage(params);

  return (
    <div className="page-container">
      <PageTitle title={t.services.title} lead={t.services.lead} />

      <section aria-labelledby="list-title" className="mt-8 lg:mt-[66px]">
        <h2 id="list-title" className="sr-only">{t.home.servicesTitle}</h2>
        <div className="grid gap-5 lg:grid-cols-12 lg:gap-x-gutter">
          {serviceSlugs.map((slug) => (
            <ServiceDetailCard key={slug} lang={lang} slug={slug} service={t.services.items[slug]} />
          ))}
        </div>
      </section>

      <section aria-labelledby="features-title" className="py-10 lg:pt-16 lg:pb-7">
        <h2 id="features-title" className="sr-only">{t.services.featuresTitle}</h2>
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-12 lg:gap-x-gutter">
          {t.services.features.map((feature) => (
            <li key={feature.title} className="reveal flex gap-5 lg:col-span-3">
              <Icon name={feature.icon} size={50} />
              <div>
                <h3 className="text-lead font-medium">{feature.title}</h3>
                <p className="mt-2 text-small text-body lg:leading-[1.2]">{feature.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
