"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import type { Dictionary } from "@/lib/dictionaries";
import { buttonStyles, Icon } from "./ui";

type FormText = Dictionary["contact"]["form"];
type FieldName = keyof FormText["errors"];

const validators: Record<FieldName, (value: string) => boolean> = {
  name: (value) => /\S+\s+\S+/.test(value.trim()),
  phone: (value) => /^(\+?90|0)?5\d{9}$/.test(value.replace(/[\s()-]/g, "")),
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()),
  subject: (value) => value !== "",
};
const fieldNames = Object.keys(validators) as FieldName[];

const controlStyle =
  "w-full rounded-button border-2 border-line bg-surface text-lead text-ink transition placeholder:text-body hover:border-rule focus:border-brand aria-invalid:border-danger lg:text-small";

function Field({ name, label, icon, error, className = "", children }: {
  name: string;
  label: string;
  icon?: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-1.5 block text-small">{label}</label>
      <div className="relative">
        {icon && <Icon name={icon} size={20} className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2" />}
        {children}
      </div>
      {error && <p id={`${name}-error`} className="mt-1 text-small text-danger">{error}</p>}
    </div>
  );
}

export function ContactForm({ t }: { t: FormText }) {
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const successRef = useRef<HTMLDivElement>(null);

  const check = (name: FieldName, value: string) => (validators[name](value) ? undefined : t.errors[name]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next: typeof errors = {};
    for (const name of fieldNames) {
      const error = check(name, String(data.get(name) ?? ""));
      if (error) next[name] = error;
    }
    setErrors(next);

    const firstInvalid = fieldNames.find((name) => next[name]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`#${firstInvalid}`)?.focus();
      return;
    }

    // Ders gereği gerçek gönderim yok: yalnızca gönderim durumu canlandırılır
    setStatus("sending");
    await new Promise((resolve) => setTimeout(resolve, 900));
    setStatus("done");
    requestAnimationFrame(() => successRef.current?.focus());
  }

  if (status === "done") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="flex flex-col items-start gap-3 py-10 outline-none">
        <Icon name="certified" size={56} />
        <p className="font-heading text-lg font-semibold">{t.successTitle}</p>
        <p className="text-small text-body">{t.successText}</p>
        <button type="button" onClick={() => setStatus("idle")} className={buttonStyles.outline}>{t.again}</button>
      </div>
    );
  }

  const control = (name: FieldName) => ({
    id: name,
    name,
    required: true,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
    // Hata görünürken kullanıcı düzelttikçe mesaj güncellenir
    onChange: (event: { target: { value: string } }) => {
      const { value } = event.target;
      if (errors[name]) setErrors((current) => ({ ...current, [name]: check(name, value) }));
    },
  });
  const inputStyle = `${controlStyle} h-11 pr-3 pl-10 lg:h-9`;

  return (
    <form noValidate onSubmit={onSubmit} className="mt-3 grid gap-x-[18px] gap-y-3 md:grid-cols-2 lg:gap-y-2.5">
      <Field name="name" label={t.name} icon="people" error={errors.name}>
        <input {...control("name")} type="text" autoComplete="name" placeholder={t.name} className={inputStyle} />
      </Field>
      <Field name="phone" label={t.phone} icon="phone" error={errors.phone}>
        <input {...control("phone")} type="tel" autoComplete="tel" placeholder={t.phonePlaceholder} className={inputStyle} />
      </Field>
      <Field name="email" label={t.email} icon="mail" error={errors.email} className="md:col-span-2">
        <input {...control("email")} type="email" autoComplete="email" placeholder={t.emailPlaceholder} className={inputStyle} />
      </Field>
      <Field name="subject" label={t.subject} icon="tag" error={errors.subject} className="md:col-span-2">
        <select {...control("subject")} defaultValue="" className={`${inputStyle} invalid:text-body`}>
          <option value="" disabled>{t.subjectPlaceholder}</option>
          {t.subjects.map((subject) => <option key={subject}>{subject}</option>)}
        </select>
      </Field>
      <Field name="message" label={t.message} className="md:col-span-2">
        <textarea id="message" name="message" placeholder={t.messagePlaceholder} className={`${controlStyle} block min-h-24 px-4 py-2.5 lg:min-h-[61px]`} />
      </Field>
      <div className="flex flex-wrap items-center gap-4 md:col-span-2 lg:mt-2">
        <button type="submit" disabled={status === "sending"} className={`${buttonStyles.primary} min-w-[122px] text-lead`}>
          <Icon name="calendar" size={20} />
          {status === "sending" ? t.sending : t.submit}
        </button>
        <p className="flex flex-1 basis-56 items-center gap-4 text-small">
          <Icon name="lock" size={22} />
          <span className="max-w-[17.5rem]">{t.note}</span>
        </p>
      </div>
    </form>
  );
}
