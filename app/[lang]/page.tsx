import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { CountUp } from "@/components/count-up";
import { DoctorCard, ServiceCard } from "@/components/cards";
import { ButtonLink, Icon } from "@/components/ui";
import { getPage } from "@/lib/dictionaries";
import { pageMetadata, paths, serviceSlugs } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang, t } = await getPage(params);
  return pageMetadata(lang, paths.home, t.home.meta);
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang, t } = await getPage(params);

  return (
    <>
      <section className="page-container grid grid-cols-[1fr_42%] items-center gap-x-2 lg:h-[349px] lg:grid-cols-12 lg:items-start lg:gap-x-gutter">
        <div className="py-5 md:py-10 lg:col-span-6 lg:pt-[34px] lg:pb-0">
          <h1 className="hero-item text-[1.3125rem] leading-tight font-bold md:text-4xl lg:text-h1">
            {t.home.titleLines[0]}
            <br />
            {t.home.titleLines[1]}
          </h1>
          <p style={{ "--i": 1 } as CSSProperties} className="hero-item mt-3 text-small text-body md:hidden">{t.home.leadMobile}</p>
          <p style={{ "--i": 1 } as CSSProperties} className="hero-item mt-7 hidden max-w-[29rem] text-body md:block">{t.home.lead}</p>
          <div style={{ "--i": 2 } as CSSProperties} className="hero-item mt-4 flex flex-wrap gap-3 md:mt-7 lg:gap-14">
            <ButtonLink href={`/${lang}${paths.contact}#form`} icon="calendar" className="lg:w-[164px]">{t.nav.book}</ButtonLink>
            <ButtonLink href={`/${lang}${paths.tour}`} icon="play" variant="outline" className="max-md:hidden lg:min-w-[206px]">
              {t.home.tourButton}
            </ButtonLink>
          </div>
        </div>
        <div className="self-end lg:col-span-6 lg:self-start lg:pl-8">
          <Image
            src="/images/hero-doctor.webp"
            alt={t.home.heroAlt}
            width={1080}
            height={900}
            preload
            fetchPriority="high"
            sizes="(min-width: 64rem) 419px, 42vw"
            className="hero-in mx-auto h-auto w-full lg:h-[349px] lg:w-auto"
          />
        </div>
      </section>

      <section aria-labelledby="services-title" className="page-container">
        <h2 id="services-title" className="sr-only">{t.home.servicesTitle}</h2>
        <div className="grid gap-4 lg:grid-cols-12 lg:gap-x-gutter">
          {serviceSlugs.map((slug) => (
            <ServiceCard key={slug} lang={lang} slug={slug} service={t.services.items[slug]} more={t.home.more} />
          ))}
        </div>
      </section>

      <section aria-labelledby="doctors-title" className="page-container pt-8 pb-8 lg:pt-5 lg:pb-0">
        <div className="mb-4 lg:mb-2.5 lg:flex lg:items-baseline lg:gap-[72px]">
          <h2 id="doctors-title" className="text-2xl font-semibold md:text-h2 lg:whitespace-nowrap">{t.home.doctorsTitle}</h2>
          <p className="mt-1 text-small text-body">{t.home.doctorsLead}</p>
        </div>
        <div className="grid grid-cols-3 gap-2 md:gap-4 lg:grid-cols-12 lg:gap-x-gutter">
          {t.doctors.items.map((doctor) => (
            <DoctorCard key={doctor.id} lang={lang} doctor={doctor} photoAlt={t.doctors.photoAlt} />
          ))}
        </div>
      </section>

      <section aria-labelledby="stats-title" className="relative overflow-hidden bg-mint-soft py-8 lg:flex lg:h-[224px] lg:items-center lg:py-0">
        <h2 id="stats-title" className="sr-only">{t.home.statsTitle}</h2>
        <svg viewBox="0 0 1440 224" preserveAspectRatio="none" aria-hidden="true" className="pulse-line absolute inset-0 size-full">
          <path
            pathLength={1}
            d="M0 180h180l16-22 16 22h40l14 18 22-150 24 172 16-40h260l16-22 16 22h40l14 18 22-150 24 172 16-40h260l16-22 16 22h40l14 18 22-150 24 172 16-40h260"
            fill="none"
            stroke="#ccfbf1"
            strokeWidth="4"
            vectorEffect="non-scaling-stroke"
            strokeLinejoin="round"
          />
        </svg>
        <ul className="page-container relative grid grid-cols-4 lg:grid-cols-12 lg:gap-x-gutter">
          {t.home.stats.map((stat) => (
            <li
              key={stat.label}
              className="flex flex-col items-center gap-1 px-0.5 text-center not-first:border-l-2 not-first:border-rule md:flex-row md:justify-center md:gap-4 md:text-left lg:col-span-3 lg:-ml-0.5 lg:h-[62px] lg:justify-start lg:gap-7 lg:pl-5"
            >
              <Icon name={stat.icon} size={48} className="max-md:size-7" />
              <p className="flex flex-col font-heading font-medium">
                <span className="text-lg leading-tight font-semibold text-brand md:text-h3"><CountUp value={stat.value} /></span>
                <span className="text-xs md:text-small lg:mt-1 lg:text-lead">{stat.label}</span>
              </p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
