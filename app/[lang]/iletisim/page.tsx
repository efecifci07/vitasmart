import type { Metadata } from "next";
import type { ReactNode } from "react";
import { ContactForm } from "@/components/contact-form";
import { Icon, PageTitle } from "@/components/ui";
import { getPage } from "@/lib/dictionaries";
import { contact, pageMetadata, paths } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/iletisim">): Promise<Metadata> {
  const { lang, t } = await getPage(params);
  return pageMetadata(lang, paths.contact, t.contact.meta);
}

function InfoRow({ icon, title, children }: { icon: string; title: string; children: ReactNode }) {
  return (
    <li className="flex gap-3">
      <Icon name={icon} size={46} />
      <div>
        <h3 className="text-lead font-medium text-brand-dark">{title}</h3>
        <div className="mt-1 text-small text-body">{children}</div>
      </div>
    </li>
  );
}

export default async function ContactPage({ params }: PageProps<"/[lang]/iletisim">) {
  const { t } = await getPage(params);
  const c = t.contact;

  return (
    <div className="page-container pb-8 lg:pb-1">
      <PageTitle title={c.title} lead={c.lead} />

      <div className="mt-6 grid gap-4 lg:mt-8 lg:grid-cols-12 lg:gap-x-gutter">
        <section aria-labelledby="info-title" className="card px-3 py-4 lg:col-span-5 lg:py-[15px]">
          <h2 id="info-title" className="sr-only">{c.infoTitle}</h2>
          <ul className="flex h-full flex-col justify-between gap-6">
            <InfoRow icon="pin" title={c.address}>
              <address className="not-italic">
                {c.addressLines.map((line) => <span key={line} className="block">{line}</span>)}
              </address>
            </InfoRow>
            <InfoRow icon="phone" title={c.phone}>
              <a href={contact.phoneHref} className="-my-3 inline-flex min-h-11 items-center hover:underline">{contact.phone}</a>
            </InfoRow>
            <InfoRow icon="mail" title={c.email}>
              <a href={`mailto:${contact.email}`} className="-my-3 inline-flex min-h-11 items-center hover:underline">{contact.email}</a>
            </InfoRow>
            <InfoRow icon="clock" title={c.hours}>
              <dl className="grid grid-cols-[150px_auto]">
                {c.hoursRows.map(([day, hours]) => (
                  <div key={day} className="contents">
                    <dt>{day}</dt>
                    <dd>{hours}</dd>
                  </div>
                ))}
              </dl>
            </InfoRow>
            <li className="flex items-center gap-3">
              <Icon name="shield" size={46} />
              <p className="text-small leading-[1.7] text-body">{c.privacyLines[0]}<br />{c.privacyLines[1]}</p>
            </li>
          </ul>
        </section>

        <section id="form" aria-labelledby="form-title" className="card px-4 py-5 lg:col-span-7 lg:px-[46px] lg:pt-4 lg:pr-[22px] lg:pb-3">
          <h2 id="form-title" className="text-lg font-semibold">{c.form.title}</h2>
          <p className="mt-2 text-small text-body">{c.form.lead}</p>
          <ContactForm t={c.form} />
        </section>
      </div>
    </div>
  );
}
