import type { Dictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/site";
import { ButtonLink } from "./ui";

/** 404 görseli: "0" yerine kalp, içinden geçen nabız çizgisi düzleşir. */
export function NotFoundArt() {
  return (
    <svg viewBox="0 0 640 220" role="img" aria-label="404" className="mx-auto h-auto w-full max-w-xl">
      <g fill="none" stroke="#0d9488" strokeWidth="20" strokeLinecap="round" strokeLinejoin="round">
        <path d="M120 40 40 140h110M120 90v100" />
        <path d="M570 40l-80 100h110M570 90v100" />
      </g>
      <path d="M320 192 238 108a46 46 0 0 1 66-64l16 16 16-16a46 46 0 0 1 66 64Z" fill="#ccfbf1" stroke="#115e59" strokeWidth="10" strokeLinejoin="round" />
      <path d="M180 112h92l16-34 24 66 18-32h130" fill="none" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function NotFoundContent({ lang, t }: { lang: Locale; t: Dictionary["notFound"] }) {
  return (
    <div lang={lang} className="flex flex-col items-center text-center">
      <h1 className="text-2xl font-bold lg:text-h2">{t.title}</h1>
      <p className="mt-3 max-w-md text-body">{t.text}</p>
      <ButtonLink href={`/${lang}`} className="mt-6 min-w-[164px]">{t.home}</ButtonLink>
    </div>
  );
}
