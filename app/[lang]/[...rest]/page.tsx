import { notFound } from "next/navigation";

/** /tr veya /en altındaki bilinmeyen adresler, o dildeki 404 sayfasını gösterir. */
export default function UnknownPage() {
  notFound();
}
