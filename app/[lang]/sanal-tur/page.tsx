import type { Metadata } from "next";
import { CtaBand } from "@/components/cards";
import { TourSlider } from "@/components/tour-slider";
import { PageTitle } from "@/components/ui";
import { getPage } from "@/lib/dictionaries";
import { pageMetadata, paths } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[lang]/sanal-tur">): Promise<Metadata> {
  const { lang, t } = await getPage(params);
  return pageMetadata(lang, paths.tour, t.tour.meta);
}

export default async function TourPage({ params }: PageProps<"/[lang]/sanal-tur">) {
  const { lang, t } = await getPage(params);

  return (
    <>
      <div className="page-container">
        <PageTitle title={t.tour.title} lead={t.tour.lead} />
        <TourSlider t={t.tour} />
      </div>
      <CtaBand lang={lang} t={t} />
    </>
  );
}
