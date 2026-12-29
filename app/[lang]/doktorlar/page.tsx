import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cards";
import { ButtonLink, PageTitle } from "@/components/ui";
import { getPage } from "@/lib/dictionaries";
import { pageMetadata, paths } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/doktorlar">): Promise<Metadata> {
  const { lang, t } = await getPage(params);
  return pageMetadata(lang, paths.doctors, t.doctors.meta);
}

export default async function DoctorsPage({ params }: PageProps<"/[lang]/doktorlar">) {
  const { lang, t } = await getPage(params);
  const d = t.doctors;

  return (
    <>
      <div className="page-container">
        <PageTitle title={d.title} lead={d.lead} />
        <h2 className="sr-only">{d.listTitle}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:mt-12 lg:grid-cols-12 lg:gap-x-gutter">
          {d.items.map((doctor, i) => (
            <article key={doctor.id} id={doctor.id} className="card card-hover flex flex-col p-4 lg:col-span-4">
              <Image
                src={`/images/${doctor.id}.webp`}
                alt={`${doctor.name} ${d.photoAlt}`}
                width={640}
                height={900}
                loading={i === 0 ? "eager" : "lazy"}
                sizes="(min-width: 64rem) 316px, (min-width: 48rem) 45vw, 90vw"
                className="aspect-[4/5] w-full rounded-sm object-cover object-top"
              />
              <h3 className="mt-4 text-h3">{doctor.name}</h3>
              <p className="mt-1 text-brand-dark">{doctor.branch}</p>
              <p className="mt-3 text-small text-body">{doctor.bio}</p>
              <h4 className="mt-4 text-small font-semibold">{d.focus}</h4>
              <ul className="mt-2 mb-5 flex flex-wrap gap-2 text-small">
                {doctor.focus.map((item) => <li key={item} className="rounded-button bg-mint px-3 py-1.5 text-brand-dark">{item}</li>)}
              </ul>
              <ButtonLink href={`/${lang}${paths.contact}#form`} icon="calendar" className="mt-auto w-full">
                {t.nav.book}
                <span className="sr-only">: {doctor.name}</span>
              </ButtonLink>
            </article>
          ))}
        </div>
      </div>
      <CtaBand lang={lang} t={t} />
    </>
  );
}
