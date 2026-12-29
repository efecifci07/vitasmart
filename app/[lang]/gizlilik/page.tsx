import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { getPage } from "@/lib/dictionaries";
import { pageMetadata, paths } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/gizlilik">): Promise<Metadata> {
  const { lang, t } = await getPage(params);
  return pageMetadata(lang, paths.privacy, t.legal.privacy.meta);
}

export default async function PrivacyPage({ params }: PageProps<"/[lang]/gizlilik">) {
  const { t } = await getPage(params);
  return <LegalPage content={t.legal.privacy} />;
}
