"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import { RoomArt } from "./room-art";
import { buttonStyles } from "./ui";

/** Kaydırmalı sanal tur: dokunmatik kaydırma, düğmeler ve ok tuşlarıyla çalışır. */
export function TourSlider({ t }: { t: Dictionary["tour"] }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const last = t.rooms.length - 1;

  const goTo = (target: number) => {
    const element = track.current;
    if (!element) return;
    const next = Math.max(0, Math.min(last, target));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    element.scrollTo({ left: next * element.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    goTo(index + (event.key === "ArrowRight" ? 1 : -1));
  };

  return (
    <section aria-roledescription="carousel" aria-label={t.sliderLabel} className="mt-8 lg:mt-12">
      <div
        ref={track}
        tabIndex={0}
        role="group"
        aria-label={t.sliderLabel}
        onKeyDown={onKeyDown}
        onScroll={(event) => {
          const { scrollLeft, clientWidth } = event.currentTarget;
          setIndex(Math.round(scrollLeft / clientWidth));
        }}
        className="card flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {t.rooms.map((room, i) => (
          <figure key={room.id} aria-hidden={i !== index} className="w-full shrink-0 snap-center">
            <RoomArt id={room.id} alt={room.alt} />
            <figcaption className="p-5 lg:p-6">
              <h2 className="text-h3">{room.name}</h2>
              <p className="mt-2 text-body">{room.text}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label={t.previous} className={`${buttonStyles.primary} w-12`}>←</button>
        <ul className="flex flex-wrap justify-center gap-2">
          {t.rooms.map((room, i) => (
            <li key={room.id}>
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-label={room.name}
                aria-current={i === index}
                className="group inline-flex size-11 items-center justify-center rounded-button text-small md:w-auto md:border-2 md:border-line md:px-4 md:aria-[current=true]:border-brand md:aria-[current=true]:bg-mint-soft"
              >
                <span className="size-3 rounded-full bg-rule transition group-aria-[current=true]:scale-125 group-aria-[current=true]:bg-brand md:hidden" />
                <span className="max-md:hidden">{room.name}</span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => goTo(index + 1)} disabled={index === last} aria-label={t.next} className={`${buttonStyles.primary} w-12`}>→</button>
      </div>
      <p aria-live="polite" className="sr-only">{t.rooms[index].name}</p>
      <p className="mt-3 text-center text-small text-body">{t.note}</p>
    </section>
  );
}
