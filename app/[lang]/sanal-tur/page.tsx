import type { Metadata } from "next";
import { CtaBand } from "@/components/cards";
import { ExamRoom } from "@/components/exam-room/exam-room";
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
        <ExamRoom lang={lang} t={t.tour.exam} book={t.nav.book} />
        <h2 className="mt-12 text-2xl font-semibold lg:mt-16 lg:text-h2">{t.tour.othersTitle}</h2>
        <TourSlider t={t.tour} />
      </div>
      <CtaBand lang={lang} t={t} />
    </>
  );
}
