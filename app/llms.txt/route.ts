import en from "@/lib/dictionaries/en";
import tr from "@/lib/dictionaries/tr";
import { contact, locales, paths, servicePath, serviceSlugs, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

const dictionaries = { tr, en };
const headings = { tr: "Türkçe sayfalar", en: "English pages" };

/** Yapay zekâ arama motorları için site özeti (https://llmstxt.org). */
export function GET() {
  const sections = locales.map((lang) => {
    const t = dictionaries[lang];
    const pages: [string, { title: string; description: string }][] = [
      [paths.home, t.home.meta],
      [paths.services, t.services.meta],
      ...serviceSlugs.map((slug): [string, { title: string; description: string }] => [servicePath(slug), t.services.items[slug].meta]),
      [paths.doctors, t.doctors.meta],
      [paths.tour, t.tour.meta],
      [paths.contact, t.contact.meta],
      [paths.guide, t.guide.meta],
      [paths.privacy, t.legal.privacy.meta],
      [paths.terms, t.legal.terms.meta],
    ];
    const list = pages.map(([path, meta]) => `- [${meta.title}](${siteUrl}/${lang}${path}): ${meta.description}`);
    return `## ${headings[lang]}\n\n${list.join("\n")}`;
  });

  const body = `# VitaSmart

> ${tr.home.meta.description}

VitaSmart bir öğrenci projesidir; gerçek bir sağlık kuruluşu değildir. / VitaSmart is a student project, not a real healthcare provider.

- Adres / Address: ${tr.contact.addressLines.join(", ")}
- Telefon / Phone: ${contact.phone}
- E-posta / Email: ${contact.email}
- Çalışma saatleri / Hours: ${tr.contact.hoursRows.map((row) => row.join(" ")).join(", ")}

${sections.join("\n\n")}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
