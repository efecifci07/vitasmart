import Image from "next/image";
import Link from "next/link";
import type { Dictionary } from "@/lib/dictionaries";
import { paths, servicePath, type Locale, type ServiceSlug } from "@/lib/site";
import { ButtonLink, Icon } from "./ui";

type Service = Dictionary["services"]["items"][ServiceSlug];
type Doctor = Dictionary["doctors"]["items"][number];

/** Ana sayfa hizmet kartı: solda ikon, ortada başlık. */
export function ServiceCard({ lang, slug, service, more }: { lang: Locale; slug: ServiceSlug; service: Service; more: string }) {
  return (
    <article className="card card-hover reveal relative flex gap-4 p-4 lg:col-span-4 lg:min-h-[200px] lg:gap-2 lg:px-2.5 lg:pt-[21px]">
      <Icon name={service.icon} size={48} className="mt-6 lg:mt-8" />
      <div className="min-w-0 flex-1">
        <h3 className="text-center text-xl font-semibold lg:text-h3">{service.name}</h3>
        <p className="mt-2 text-small text-body lg:mt-3 lg:leading-[1.2]">{service.short}</p>
        <Link
          href={`/${lang}${servicePath(slug)}`}
          aria-label={`${service.name}: ${more}`}
          className="group mt-2 inline-flex min-h-11 items-center gap-1 text-small text-brand-dark after:absolute after:inset-0 lg:mt-5"
        >
          {more}
          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </article>
  );
}

/** Hizmetler sayfası kartı: üstte ikon, altta tam genişlik düğme. */
export function ServiceDetailCard({ lang, slug, service }: { lang: Locale; slug: ServiceSlug; service: Service }) {
  const href = slug === "tele-tip" ? `${paths.contact}#form` : servicePath(slug);
  return (
    <article className="card card-hover reveal flex flex-col p-5 lg:col-span-4 lg:min-h-[260px]">
      <Icon name={service.icon} size={56} />
      <h3 className="mt-3 text-h3">
        <Link href={`/${lang}${servicePath(slug)}`} className="relative after:absolute after:inset-x-0 after:-inset-y-2 hover:underline">{service.name}</Link>
      </h3>
      <p className="mt-4 mb-4 text-small text-body lg:mb-2 lg:leading-[1.2]">{service.text}</p>
      <ButtonLink href={`/${lang}${href}`} className="mt-auto w-full justify-between! px-8 lg:min-h-10">
        {service.button}
        <span aria-hidden="true">→</span>
      </ButtonLink>
    </article>
  );
}

/** Ana sayfa doktor kartı. Mobil tasarımdaki gibi üçü yan yana durur. */
export function DoctorCard({ lang, doctor, photoAlt }: { lang: Locale; doctor: Doctor; photoAlt: string }) {
  return (
    <article className="group card card-hover reveal relative flex flex-col gap-2 p-2 md:gap-3 md:p-3 lg:col-span-4 lg:min-h-[200px] lg:flex-row lg:gap-9 lg:px-3 lg:py-[17px]">
      <Image
        src={`/images/${doctor.id}.webp`}
        alt={`${doctor.name} ${photoAlt}`}
        width={640}
        height={900}
        sizes="(min-width: 64rem) 116px, 33vw"
        className="aspect-[116/163] w-full rounded-sm object-cover object-top transition-transform duration-500 ease-soft group-hover:scale-[1.04] lg:w-[116px]"
      />
      <div className="min-w-0 lg:pt-2">
        <h3 className="text-[0.8125rem] leading-snug font-medium md:text-lg">
          <Link href={`/${lang}${paths.doctors}#${doctor.id}`} className="after:absolute after:inset-0">{doctor.name}</Link>
        </h3>
        <p className="mt-1 text-xs text-body md:text-small lg:mt-5">{doctor.branch}</p>
      </div>
    </article>
  );
}

export function CtaBand({ lang, t }: { lang: Locale; t: Dictionary }) {
  return (
    <section className="mt-12 bg-mint-soft py-12 lg:mt-20">
      <div className="page-container reveal flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-semibold lg:text-h2">{t.cta.title}</h2>
          <p className="mt-2 text-body">{t.cta.text}</p>
        </div>
        <ButtonLink href={`/${lang}${paths.contact}#form`} icon="calendar" className="min-w-[164px]">{t.nav.book}</ButtonLink>
      </div>
    </section>
  );
}
