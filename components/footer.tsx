import Link from "next/link";
import type { ReactNode } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import { contact, paths, type Locale } from "@/lib/site";

const Svg = ({ children, className = "size-5" }: { children: ReactNode; className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
    {children}
  </svg>
);

const socials = [
  { name: "Facebook", href: "https://www.facebook.com/", icon: <path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.500 8v2.500H8V14h2.500v6H14v-6h2.500l.5-3.500h-3V8.500A.5.5 0 0 1 14 8Z" fill="currentColor" stroke="none" /> },
  { name: "Instagram", href: "https://www.instagram.com/", icon: <><rect x="5" y="5" width="14" height="14" rx="4" /><circle cx="12" cy="12" r="3.200" /><path d="M16 8h.01" /></> },
  { name: "YouTube", href: "https://www.youtube.com/", icon: <path fillRule="evenodd" d="M7 6.500h10a3 3 0 0 1 3 3v5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-5a3 3 0 0 1 3-3Zm3.500 3v5l4-2.500-4-2.500Z" fill="currentColor" stroke="none" /> },
  { name: "LinkedIn", href: "https://www.linkedin.com/", icon: <path d="M6.500 10v7M6.500 7v.01M10.500 17v-7m0 3a3 3 0 0 1 6 0v4" strokeWidth="2.400" /> },
];

const headingStyle = "text-lead font-medium";
const rowLink = "inline-flex min-h-11 items-center hover:underline lg:min-h-7";

export function Footer({ lang, t }: { lang: Locale; t: Dictionary["footer"] }) {
  const links = [
    [paths.home, t.home],
    [paths.services, t.services],
    [paths.doctors, t.doctors],
    [paths.guide, t.guide],
    [`${paths.contact}#form`, t.book],
    [paths.contact, t.contactLink],
  ];

  return (
    <footer className="bg-ink text-small text-white">
      <div className="page-container grid grid-cols-2 gap-x-gutter gap-y-10 pt-7 pb-8 lg:grid-cols-12 lg:pb-6">
        <section className="col-span-2 md:col-span-1 lg:col-span-3 lg:pt-2">
          <p className="flex items-center gap-2 font-heading text-h3">
            <Svg className="size-8 text-[#2dd4bf]">
              <path d="M12 20.500 4.200 12.600a5 5 0 0 1 7.100-7.100l.7.700.7-.7a5 5 0 0 1 7.100 7.100L12 20.500Z" />
              <path d="m8.500 11.500 2.700 2.700 4.800-4.700" />
            </Svg>
            VitaSmart
          </p>
          <p className="mt-4 max-w-[15rem]">{t.about}</p>
          <ul className="mt-6 -ml-1.5 flex gap-1.5 lg:mt-10">
            {socials.map((social) => (
              <li key={social.name}>
                <a href={social.href} target="_blank" rel="noreferrer" aria-label={social.name} className="group inline-flex size-11 items-center justify-center">
                  <span className="inline-flex size-[31px] items-center justify-center rounded-full bg-brand transition group-hover:scale-110 group-hover:bg-brand-dark">
                    <Svg>{social.icon}</Svg>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <nav aria-labelledby="footer-links" className="lg:col-span-3">
          <h2 id="footer-links" className={headingStyle}>{t.links}</h2>
          <ul className="mt-2">
            {links.map(([href, label]) => (
              <li key={href}>
                <Link href={`/${lang}${href}`} className={`${rowLink} gap-3.5`}>
                  <span aria-hidden="true" className="text-brand">&gt;</span>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <section className="lg:col-span-3">
          <h2 className={headingStyle}>{t.contact}</h2>
          <ul className="mt-2 [&_svg]:text-[#2dd4bf]">
            <li className="flex min-h-11 items-center gap-2">
              <Svg><path d="M12 21s7-6.500 7-11.500a7 7 0 0 0-14 0C5 14.500 12 21 12 21Z" /><circle cx="12" cy="9.500" r="2.500" /></Svg>
              <address className="not-italic">{t.address[0]}<br />{t.address[1]}</address>
            </li>
            <li>
              <a href={contact.phoneHref} className="inline-flex min-h-11 items-center gap-2 hover:underline lg:min-h-10">
                <Svg><path d="M6 3.500 9 4l1.500 4-2 1.700a12 12 0 0 0 5.800 5.800l1.700-2 4 1.500.5 3a2 2 0 0 1-2 2.500A15 15 0 0 1 3.500 5.500 2 2 0 0 1 6 3.500Z" /></Svg>
                {contact.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center gap-2 break-all hover:underline lg:min-h-10">
                <Svg><rect x="3.500" y="5.500" width="17" height="13" rx="1.500" /><path d="m4 7 8 6 8-6" /></Svg>
                {contact.email}
              </a>
            </li>
            <li className="flex min-h-11 items-center gap-2 lg:min-h-10">
              <Svg><circle cx="12" cy="12" r="8.500" /><path d="M12 7.500V12l3 2" /></Svg>
              {t.support}
            </li>
          </ul>
        </section>

        <section className="col-span-2 md:col-span-1 lg:col-span-3">
          <h2 className={`${headingStyle} xl:whitespace-nowrap xl:tracking-tight`}>{t.trust}</h2>
          <p className="mt-4 max-w-[15rem]">{t.trustText}</p>
          <p className="mt-7 flex h-[70px] max-w-[243px] items-center gap-3 bg-[#e5f6f0] px-3.5 leading-[1.6] font-medium text-ink">
            <Svg className="size-9 text-brand-dark"><path d="M12 3c2.500 1.800 5 2.500 8 2.500V12c0 4.500-3.500 7.500-8 9-4.500-1.500-8-4.500-8-9V5.500C7 5.500 9.500 4.800 12 3Z" /><path d="m8.500 12 2.500 2.500 4.500-4.500" /></Svg>
            <span className="whitespace-nowrap">{t.badge[0]}<br />{t.badge[1]}</span>
          </p>
        </section>
      </div>

      <div className="border-t-2 border-rule">
        <div className="page-container flex flex-col items-center gap-x-6 gap-y-1 py-3 text-center md:flex-row md:justify-between lg:grid lg:grid-cols-12">
          <p className="lg:col-span-5 lg:col-start-4 lg:text-center xl:col-span-6 xl:col-start-4">{t.copyright}</p>
          <ul className="flex items-center gap-4 whitespace-nowrap lg:col-span-4 lg:justify-between xl:col-span-3">
            <li><Link href={`/${lang}${paths.privacy}`} className="inline-flex min-h-11 items-center hover:underline">{t.privacy}</Link></li>
            <li aria-hidden="true">·</li>
            <li><Link href={`/${lang}${paths.terms}`} className="inline-flex min-h-11 items-center hover:underline">{t.terms}</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
