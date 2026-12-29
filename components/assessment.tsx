"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import { paths, type Locale } from "@/lib/site";
import { ButtonLink, buttonStyles } from "./ui";

/** Şikayeti branşla eşleştiren basit, kural tabanlı yönlendirme (teşhis koymaz). */
export function Assessment({ lang, t }: { lang: Locale; t: Dictionary }) {
  const [choice, setChoice] = useState<string | null>(null);
  const [shown, setShown] = useState(false);
  const doctor = t.doctors.items.find((item) => item.id === choice);
  const a = t.assessment;

  return (
    <section aria-labelledby="assessment-title" className="card mt-10 p-5 lg:p-8">
      <h2 id="assessment-title" className="text-h3">{a.title}</h2>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          setShown(true);
        }}
      >
        <fieldset className="mt-4">
          <legend className="text-body">{a.question}</legend>
          <div className="mt-4 grid gap-3 lg:grid-cols-3">
            {a.options.map((option) => (
              <label
                key={option.doctor}
                className="flex min-h-14 cursor-pointer items-center gap-3 rounded-button border-2 border-line bg-white px-4 py-3 text-small transition hover:border-rule has-checked:border-brand has-checked:bg-mint-soft"
              >
                <input
                  type="radio"
                  name="complaint"
                  value={option.doctor}
                  checked={choice === option.doctor}
                  onChange={() => {
                    setChoice(option.doctor);
                    setShown(false);
                  }}
                  className="size-5 shrink-0 accent-brand"
                />
                {option.label}
              </label>
            ))}
          </div>
        </fieldset>
        <button type="submit" disabled={!choice} className={`${buttonStyles.primary} mt-5 min-w-[164px]`}>{a.submit}</button>
      </form>
      <div role="status">
        {shown && doctor && (
          <div className="mt-6 flex flex-col gap-4 rounded-card bg-mint p-5 md:flex-row md:items-center md:justify-between">
            <p>
              <span className="block text-small">{a.result}</span>
              <strong className="font-heading text-lg font-semibold">{doctor.name}</strong>
              <span className="block text-small">{doctor.branch}</span>
            </p>
            <ButtonLink href={`/${lang}${paths.contact}#form`} icon="calendar">{t.nav.book}</ButtonLink>
          </div>
        )}
      </div>
      <p className="mt-5 border-l-4 border-accent pl-4 text-small text-body">{a.warning}</p>
    </section>
  );
}
