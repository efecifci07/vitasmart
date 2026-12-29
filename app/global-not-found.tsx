import type { Metadata } from "next";
import { NotFoundArt, NotFoundContent } from "@/components/not-found-content";
import { fontVariables } from "@/lib/fonts";
import en from "@/lib/dictionaries/en";
import tr from "@/lib/dictionaries/tr";
import "./globals.css";

export const metadata: Metadata = {
  title: "404 | VitaSmart",
  description: tr.notFound.title,
};

/** Dil öneki olmayan bilinmeyen adresler için iki dilli 404 sayfası. */
export default function GlobalNotFound() {
  return (
    <html lang="tr" className={fontVariables}>
      <body>
        <main className="page-container flex min-h-dvh flex-col justify-center gap-10 py-12">
          <NotFoundArt />
          <div className="grid gap-12 md:grid-cols-2">
            <NotFoundContent lang="tr" t={tr.notFound} />
            <NotFoundContent lang="en" t={en.notFound} />
          </div>
        </main>
      </body>
    </html>
  );
}
