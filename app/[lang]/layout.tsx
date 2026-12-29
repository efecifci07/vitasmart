import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { JsonLd } from "@/components/ui";
import { getPage } from "@/lib/dictionaries";
import { fontVariables } from "@/lib/fonts";
import { contact, locales, siteUrl } from "@/lib/site";
import "../globals.css";

export const metadata: Metadata = { metadataBase: new URL(siteUrl) };
export const viewport: Viewport = { themeColor: "#0d9488" };

// /tr ve /en dışındaki ilk segmentler global-not-found sayfasına düşer
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang, t } = await getPage(params);

  return (
    <html lang={lang} className={fontVariables} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only z-30 rounded-button bg-ink px-4 py-3 text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2">
          {t.nav.skip}
        </a>
        <Header lang={lang} t={t.nav} />
        <div id="page">
          <ViewTransition>
            <main id="main" tabIndex={-1} className="outline-none">{children}</main>
          </ViewTransition>
          <Footer lang={lang} t={t.footer} />
        </div>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "MedicalClinic",
            "@id": `${siteUrl}/#clinic`,
            name: "VitaSmart",
            description: t.home.meta.description,
            url: `${siteUrl}/${lang}`,
            logo: `${siteUrl}/images/logo.webp`,
            image: `${siteUrl}/og/${lang}.jpg`,
            telephone: "+908501234567",
            email: contact.email,
            address: {
              "@type": "PostalAddress",
              streetAddress: t.footer.address[0],
              addressLocality: "Ataşehir",
              addressRegion: "İstanbul",
              addressCountry: "TR",
            },
            openingHoursSpecification: [
              { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:30", closes: "18:00" },
              { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "14:00" },
            ],
            medicalSpecialty: ["Surgical", "Cardiovascular", "PrimaryCare"],
          }}
        />
      </body>
    </html>
  );
}
