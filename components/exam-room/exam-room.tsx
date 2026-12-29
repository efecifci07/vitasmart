"use client";

import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import { paths, type Locale } from "@/lib/site";
import { RoomArt } from "../room-art";
import { ButtonLink, buttonStyles } from "../ui";
import type { ExamRoomScene, StationId, View } from "./scene";

const toolButton =
  "inline-flex h-11 min-w-11 items-center justify-center rounded-button border-2 border-line bg-white px-3 text-small font-medium transition hover:border-brand aria-pressed:border-brand aria-pressed:bg-mint";

/** Kuş bakışı gezilebilen 3D muayene odası. Three.js yalnızca bu bölümde ve sonradan yüklenir. */
export function ExamRoom({ lang, t, book }: { lang: Locale; t: Dictionary["tour"]["exam"]; book: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const markers = useRef(new Map<string, HTMLButtonElement>());
  const scene = useRef<ExamRoomScene>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "failed">("loading");
  const [selected, setSelected] = useState<StationId | null>(null);
  const [view, setView] = useState<View>("angle");

  const index = t.stations.findIndex((station) => station.id === selected);
  const station = index >= 0 ? t.stations[index] : null;

  const pick = (id: StationId | null) => {
    setSelected(id);
    scene.current?.select(id);
  };
  const step = (amount: number) => {
    const count = t.stations.length;
    pick(t.stations[index < 0 ? 0 : (index + amount + count) % count].id as StationId);
  };

  useEffect(() => {
    let cancelled = false;
    const load = () => import("./scene")
      .then(async ({ createExamRoom }) => {
        if (cancelled || !canvasRef.current) return;
        const room = await createExamRoom({
          canvas: canvasRef.current,
          reducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          onPick: (id) => {
            setSelected(id);
            scene.current?.select(id);
          },
          onProject: (id, x, y) => {
            const marker = markers.current.get(id);
            if (marker) marker.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
          },
        });
        if (cancelled) return room.dispose(); // Kurulum bitmeden sayfadan çıkıldı
        scene.current = room;
        setStatus("ready");
      })
      .catch(() => !cancelled && setStatus("failed")); // WebGL yoksa çizim görünür kalır
    // Önce sayfa açılsın, 3D sahne tarayıcı boşa çıkınca yüklensin (Safari'de requestIdleCallback yok)
    const idle = "requestIdleCallback" in window;
    const timer = idle ? window.requestIdleCallback(load, { timeout: 2000 }) : setTimeout(load, 300);
    return () => {
      cancelled = true;
      if (idle) window.cancelIdleCallback(timer as number);
      else clearTimeout(timer);
      scene.current?.dispose();
      scene.current = null;
    };
  }, []);

  return (
    <section
      aria-labelledby="exam-title"
      className="mt-8 lg:mt-10"
      onKeyDown={(event) => event.key === "Escape" && selected && pick(null)}
    >
      <h2 id="exam-title" className="text-2xl font-semibold lg:text-h2">{t.title}</h2>
      <p className="mt-2 max-w-2xl text-body">{t.lead}</p>

      <div className="mt-5 grid gap-4 lg:grid-cols-12 lg:gap-x-gutter">
        <div className="relative aspect-square overflow-hidden rounded-card border-2 border-line bg-linear-to-b from-mint-soft to-mint md:aspect-[16/11] lg:col-span-8 lg:aspect-auto lg:h-[560px]">
          {status !== "ready" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
              <RoomArt id="exam" alt={t.alt} />
              <p role="status" className="text-small text-body">{status === "loading" ? t.loading : t.failed}</p>
            </div>
          )}
          {status !== "failed" && (
            <canvas ref={canvasRef} role="img" aria-label={t.alt} className={`absolute inset-0 size-full cursor-grab transition-opacity duration-700 active:cursor-grabbing ${status === "ready" ? "opacity-100" : "opacity-0"}`} />
          )}

          {status === "ready" && (
            <>
              <ul>
                {t.stations.map((item, i) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      ref={(element) => {
                        if (element) markers.current.set(item.id, element);
                        else markers.current.delete(item.id);
                      }}
                      onClick={() => pick(item.id as StationId)}
                      aria-pressed={selected === item.id}
                      aria-label={`${i + 1}. ${item.name}`}
                      className="group absolute top-0 left-0 inline-flex size-11 items-center justify-center hover:z-10 focus-visible:z-10 aria-pressed:z-10"
                    >
                      <span className="marker inline-flex size-8 items-center justify-center rounded-full border-2 border-white bg-brand-dark font-heading text-small font-semibold text-white shadow-lg transition group-hover:scale-115 group-aria-pressed:scale-115 group-aria-pressed:bg-accent group-aria-pressed:text-ink">
                        {i + 1}
                      </span>
                      <span aria-hidden="true" className="pointer-events-none absolute bottom-full rounded-button bg-ink px-2.5 py-1 text-xs whitespace-nowrap text-white opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                        {item.name}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="absolute inset-x-3 bottom-3 z-20 flex justify-between gap-2">
                <div role="group" aria-label={t.viewLabel} className="flex gap-2">
                  {(["angle", "top"] as const).map((value) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={view === value}
                      onClick={() => {
                        setView(value);
                        scene.current?.setView(value);
                      }}
                      className={toolButton}
                    >
                      {t.views[value]}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <button type="button" aria-label={t.zoomOut} onClick={() => scene.current?.zoomBy(1.2)} className={toolButton}>−</button>
                  <button type="button" aria-label={t.zoomIn} onClick={() => scene.current?.zoomBy(1 / 1.2)} className={toolButton}>+</button>
                </div>
              </div>
            </>
          )}
        </div>

        <div className="card flex flex-col p-5 lg:col-span-4 lg:p-6">
          <div aria-live="polite" className="flex-1">
            {station ? (
              <div key={station.id} className="panel-in">
                <p className="text-small font-medium text-brand-dark">{index + 1} / {t.stations.length}</p>
                <h3 className="mt-1 text-h3">{station.name}</h3>
                <p className="mt-3 leading-normal text-body">{station.text}</p>
                <h4 className="mt-5 text-small font-semibold">{t.happens}</h4>
                <ul className="mt-2 grid gap-2 text-small">
                  {station.actions.map((action) => (
                    <li key={action} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-1.5 size-2 shrink-0 rounded-full bg-brand" />
                      {action}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div className="panel-in">
                <h3 className="text-h3">{t.introTitle}</h3>
                <p className="mt-3 leading-normal text-body">{t.intro}</p>
              </div>
            )}
          </div>

          {station ? (
            <div className="mt-6 grid gap-3">
              <div className="flex gap-3">
                <button type="button" onClick={() => step(-1)} aria-label={t.previous} className={`${buttonStyles.outline} w-12`}>←</button>
                <button type="button" onClick={() => step(1)} className={`${buttonStyles.primary} flex-1`}>
                  {t.next}
                  <span aria-hidden="true">→</span>
                </button>
              </div>
              <button type="button" onClick={() => pick(null)} className={buttonStyles.outline}>{t.reset}</button>
            </div>
          ) : (
            <div className="mt-6 grid gap-3">
              <button type="button" onClick={() => step(1)} className={buttonStyles.primary}>{t.start}</button>
              <ButtonLink href={`/${lang}${paths.contact}#form`} variant="outline">{book}</ButtonLink>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
