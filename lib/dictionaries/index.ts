import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "../site";
import en from "./en";
import tr from "./tr";

export type { Dictionary } from "./tr";

const dictionaries = { tr, en };

/** Sayfanın params değerinden dili ve metinleri çözer. */
export async function getPage(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return { lang: lang as Locale, t: dictionaries[lang] };
}
