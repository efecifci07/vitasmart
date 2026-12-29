import type { Metadata } from "next";

export const locales = ["tr", "en"] as const;
export type Locale = (typeof locales)[number];

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Canlı adres: önce elle verilen değer, sonra Vercel'in üretim alan adı. */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const serviceSlugs = ["tele-tip", "check-up", "ai-on-degerlendirme"] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

/** Dil öneki olmadan tüm sayfalar (sitemap ve llms.txt bunu kullanır). */
export const paths = {
  home: "",
  services: "/hizmetler",
  doctors: "/doktorlar",
  tour: "/sanal-tur",
  contact: "/iletisim",
  guide: "/hasta-rehberi",
  privacy: "/gizlilik",
  terms: "/kullanim-sartlari",
} as const;

export const servicePath = (slug: ServiceSlug) => `${paths.services}/${slug}`;

export const allPaths: string[] = [
  ...Object.values(paths),
  ...serviceSlugs.map(servicePath),
];

export const contact = {
  phone: "0850 123 45 67",
  phoneHref: "tel:+908501234567",
  email: "info@vitas-mart.com",
};

/** Her sayfanın title, description, canonical, hreflang ve Open Graph bilgisi. */
export function pageMetadata(
  lang: Locale,
  path: string,
  { title, description }: { title: string; description: string },
): Metadata {
  const url = `/${lang}${path}`;
  const image = { url: `/og/${lang}.jpg`, width: 1200, height: 630, alt: "VitaSmart" };
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { tr: `/tr${path}`, en: `/en${path}`, "x-default": `/tr${path}` },
    },
    openGraph: {
      type: "website",
      siteName: "VitaSmart",
      locale: lang === "tr" ? "tr_TR" : "en_US",
      title,
      description,
      url,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
