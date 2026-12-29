"use client";

import { useEffect, useRef } from "react";

/**
 * "10.000+", "15+", "4.9" gibi değerleri görünür olunca sıfırdan saydırır.
 * Sunucudan gelen HTML hep son değeri içerir; "7/24" gibi değerlere dokunmaz.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = ref.current;
    const match = value.match(/^(\d+(?:[.,]\d+)?)(\+?)$/);
    if (!element || !match || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const [, number, suffix] = match;
    const separator = number.match(/[.,]/)?.[0] ?? "";
    const grouped = /[.,]\d{3}$/.test(number); // 10.000 binlik ayraç, 4.9 ondalık
    const target = grouped ? Number(number.replace(/[.,]/, "")) : Number(number.replace(",", "."));
    const format = (n: number) => {
      if (grouped) return Math.round(n).toString().replace(/\B(?=(\d{3})+$)/g, separator);
      return separator ? n.toFixed(1).replace(".", separator) : Math.round(n).toString();
    };

    let raf = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / 1400, 1);
          element.textContent = progress === 1 ? value : format(target * (1 - (1 - progress) ** 3)) + suffix;
          if (progress < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      element.textContent = value;
    };
  }, [value]);

  return (
    <>
      <span ref={ref} aria-hidden="true" className="tabular-nums">{value}</span>
      <span className="sr-only">{value}</span>
    </>
  );
}
