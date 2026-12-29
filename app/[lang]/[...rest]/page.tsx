import { notFound } from "next/navigation";

export const dynamicParams = true;

/** /tr veya /en altındaki bilinmeyen adresler, o dildeki 404 sayfasını gösterir. */
export default function UnknownPage() {
  notFound();
}
