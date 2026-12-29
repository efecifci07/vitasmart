"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import { paths, type Locale } from "@/lib/site";
import { ButtonLink } from "./ui";

export function Header({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const other: Locale = lang === "tr" ? "en" : "tr";

  const links = [
    { href: `/${lang}`, label: t.home },
    { href: `/${lang}${paths.services}`, label: t.services },
    { href: `/${lang}${paths.doctors}`, label: t.doctors },
    { href: `/${lang}${paths.tour}`, label: t.tour },
    { href: `/${lang}${paths.contact}`, label: t.contact },
  ];
  const isActive = (href: string) => pathname === href || (href !== `/${lang}` && pathname.startsWith(`${href}/`));

  // Menü açıkken arka plan kilitlenir, Esc ile kapanır, masaüstüne geçince kapanır
  useEffect(() => {
    if (!open) return;
    const page = document.getElementById("page");
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const onDesktop = () => setOpen(false);
    page?.setAttribute("inert", "");
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      page?.removeAttribute("inert");
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  const languageLink = (
    <Link
      href={pathname.replace(/^\/(tr|en)(?=\/|$)/, `/${other}`)}
      hrefLang={other}
      lang={other}
      scroll={false}
      aria-label={`${other.toUpperCase()} - ${t.switchLanguage}`}
      className="inline-flex size-11 items-center justify-center rounded-button border-2 border-line text-small font-medium text-ink transition hover:border-brand hover:text-brand-dark"
    >
      {other.toUpperCase()}
    </Link>
  );

  return (
    <header className="sticky top-0 z-20 bg-white">
      <div className="page-container flex h-16 items-center lg:h-[86px]">
        <Link href={`/${lang}`} aria-label={t.logo} onClick={() => setOpen(false)} className="flex min-h-11 items-center lg:w-[230px] xl:w-[255px]">
          <Image src="/images/logo.webp" alt="VitaSmart" width={480} height={127} unoptimized loading="eager" className="h-auto w-[116px]" />
        </Link>

        <nav aria-label={t.label} className="hidden lg:block">
          <ul className="flex gap-7 font-heading text-small font-medium xl:gap-[60px]">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className="relative inline-flex min-h-11 items-center whitespace-nowrap after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-left after:scale-x-0 after:bg-rule after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=page]:text-brand"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-3">
          {languageLink}
          <ButtonLink href={`/${lang}${paths.contact}#form`} icon="calendar" className="w-[164px] max-lg:hidden">
            {t.book}
          </ButtonLink>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
            onClick={() => setOpen(!open)}
            className="relative size-11 lg:hidden"
          >
            {["-translate-y-[7px]", "", "translate-y-[7px]"].map((offset, i) => (
              <span
                key={offset}
                className={`absolute top-1/2 left-[13px] -mt-px h-0.5 w-[18px] bg-[#6b7280] transition duration-300 ease-soft ${
                  open ? ["rotate-45", "opacity-0", "-rotate-45"][i] : offset
                }`}
              />
            ))}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`absolute inset-x-0 top-full h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white transition-[opacity,transform,visibility] duration-300 ease-soft lg:hidden ${
          open ? "visible opacity-100" : "invisible -translate-y-3 opacity-0"
        }`}
      >
        <nav aria-label={t.label} className="page-container pt-4 pb-8">
          <ul className="font-heading text-xl font-medium">
            {links.map((link) => (
              <li key={link.href} className="border-b border-line">
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center aria-[current=page]:font-semibold aria-[current=page]:text-brand"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div onClick={() => setOpen(false)}>
            <ButtonLink href={`/${lang}${paths.contact}#form`} icon="calendar" className="mt-6 w-full">
              {t.book}
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
