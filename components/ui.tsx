import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

/** Süs amaçlı ikon: yanındaki metin anlamı taşıdığı için alt boş bırakılır. */
export function Icon({ name, size, className = "" }: { name: string; size: number; className?: string }) {
  return (
    <Image src={`/icons/${name}.webp`} alt="" width={size} height={size} unoptimized style={{ "--icon": `${size}px` } as CSSProperties} className={`icon h-(--icon) w-(--icon) shrink-0 ${className}`} />
  );
}

const buttonBase =
  "button inline-flex min-h-12 items-center justify-center gap-4 rounded-button px-4 text-small font-medium transition duration-200 ease-soft active:scale-[0.97]";

export const buttonStyles = {
  primary: `${buttonBase} bg-brand text-white hover:bg-brand-dark focus-visible:bg-brand-dark disabled:bg-disabled disabled:text-disabled-text disabled:active:scale-100`,
  outline: `${buttonBase} border-2 border-line bg-white text-ink hover:border-brand hover:text-brand-dark`,
};

export function ButtonLink({
  href,
  variant = "primary",
  icon,
  className = "",
  children,
}: {
  href: string;
  variant?: keyof typeof buttonStyles;
  icon?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className={`${buttonStyles[variant]} ${className}`}>
      {icon && <Icon name={icon} size={26} />}
      {children}
    </Link>
  );
}

/** İç sayfaların başlığı. Mobil tasarımda başlık turkuaz, masaüstünde lacivert. */
export function PageTitle({ title, lead }: { title: string; lead?: string }) {
  return (
    <header className="pt-6 lg:pt-4">
      <h1 className="text-[1.625rem] leading-tight font-bold text-brand md:text-4xl lg:text-h1 lg:text-ink">{title}</h1>
      {lead && <p className="mt-4 max-w-[33rem] text-small text-body md:text-lead lg:mt-5">{lead}</p>}
    </header>
  );
}

export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
