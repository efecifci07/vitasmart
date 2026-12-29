import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { getPage } from "@/lib/dictionaries";
import { pageMetadata, paths } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/kullanim-sartlari">): Promise<Metadata> {
  const { lang, t } = await getPage(params);
  return pageMetadata(lang, paths.terms, t.legal.terms.meta);
}

export default async function TermsPage({ params }: PageProps<"/[lang]/kullanim-sartlari">) {
  const { t } = await getPage(params);
  return <LegalPage content={t.legal.terms} />;
}
