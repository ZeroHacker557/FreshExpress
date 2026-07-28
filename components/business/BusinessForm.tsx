"use client";

import { useActionState, useEffect, useRef, useState, type ReactNode } from "react";
import { submitBusinessApplication } from "@/app/actions/business-application";
import { initialFormState, type FormField } from "@/lib/business-form";
import type { Dict } from "@/content/i18n";
import { BUSINESS_TYPES } from "@/content/business-types";
import { REGIONS } from "@/content/regions";
import type { Locale } from "@/content/site";
import { cn } from "@/lib/cn";

const CONTROL =
  "w-full rounded-xl bg-cream px-4 text-[0.9375rem] text-body ring-1 ring-ink/8 " +
  "transition-[box-shadow,background-color] duration-150 " +
  "placeholder:text-muted/70 hover:ring-ink/15 " +
  "dark:bg-white/6 dark:ring-white/12 dark:hover:ring-white/20";

function Chevron() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted"
      fill="none"
      aria-hidden
    >
      <path
        d="m6 9 6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Field({
  id,
  label,
  hint,
  error,
  children,
  className,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        className="flex items-baseline gap-2 text-[0.8125rem] font-medium text-body"
      >
        {label}
        {hint ? (
          <span className="text-[0.75rem] font-normal text-muted">({hint})</span>
        ) : null}
      </label>
      {children}
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          className="text-[0.8125rem] text-citrus-ink dark:text-citrus"
        >
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function BusinessForm({ d, locale }: { d: Dict; locale: Locale }) {
  const t = d.business.form;
  const [state, formAction, isPending] = useActionState(
    submitBusinessApplication,
    initialFormState,
  );
  // Remounting the fields after a success clears every input at once.
  const [formKey, setFormKey] = useState(0);
  const alertRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status !== "idle") alertRef.current?.focus();
  }, [state]);

  const err = (name: FormField) => state.fieldErrors?.[name];
  const aria = (name: FormField, id: string) =>
    err(name)
      ? ({ "aria-invalid": true, "aria-describedby": `${id}-error` } as const)
      : {};

  if (state.status === "success") {
    return (
      <div
        ref={alertRef}
        tabIndex={-1}
        role="status"
        className="flex h-full flex-col items-start justify-center gap-4 outline-none"
      >
        <span className="grid size-14 place-items-center rounded-2xl bg-green/12 text-green-deep dark:text-green">
          <svg viewBox="0 0 24 24" className="size-7" fill="none" aria-hidden>
            <path
              d="m5 12.5 4.5 4.5L19 7.5"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <h3 className="font-display text-[1.5rem] leading-tight font-semibold tracking-[-0.03em]">
          {t.successTitle}
        </h3>
        <p className="max-w-[38ch] text-[0.9375rem] leading-relaxed text-muted">
          {t.successText}
        </p>
        <button
          type="button"
          onClick={() => setFormKey((k) => k + 1)}
          className="mt-2 inline-flex min-h-11 items-center rounded-full px-5 text-[0.9375rem] font-medium text-green-deep underline decoration-green/30 underline-offset-4 transition-colors hover:decoration-green dark:text-green"
        >
          {t.successAgain}
        </button>
      </div>
    );
  }

  return (
    <form key={formKey} action={formAction} noValidate className="flex flex-col gap-4">
      <input type="hidden" name="locale" value={locale} />

      {/* Honeypot — hidden from people, irresistible to bots. */}
      <div aria-hidden className="sr-only">
        <label htmlFor="fx-website">Website</label>
        <input
          id="fx-website"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <h3 className="font-display text-[1.5rem] leading-tight font-semibold tracking-[-0.03em]">
          {t.title}
        </h3>
        <p className="mt-2 text-[0.9375rem] text-muted">{t.sub}</p>
      </div>

      {state.status === "error" && state.message ? (
        <div
          ref={alertRef}
          tabIndex={-1}
          role="alert"
          className="rounded-xl bg-citrus/10 px-4 py-3 text-[0.875rem] text-citrus-ink outline-none ring-1 ring-citrus/30 dark:text-citrus"
        >
          <strong className="font-semibold">{t.errorTitle}.</strong> {state.message}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id="fx-company"
          label={t.company}
          error={err("company")}
          className="sm:col-span-2"
        >
          <input
            id="fx-company"
            name="company"
            type="text"
            required
            autoComplete="organization"
            placeholder={t.companyPlaceholder}
            className={cn(CONTROL, "h-12")}
            {...aria("company", "fx-company")}
          />
        </Field>

        <Field id="fx-type" label={t.type} error={err("type")}>
          <div className="relative">
            <select
              id="fx-type"
              name="type"
              required
              defaultValue=""
              className={cn(CONTROL, "h-12 appearance-none pr-10")}
              {...aria("type", "fx-type")}
            >
              <option value="" disabled>
                {t.typePlaceholder}
              </option>
              {BUSINESS_TYPES.map((b) => (
                <option key={b.id} value={b.id}>
                  {b[locale]}
                </option>
              ))}
            </select>
            <Chevron />
          </div>
        </Field>

        <Field id="fx-region" label={t.region} error={err("region")}>
          <div className="relative">
            <select
              id="fx-region"
              name="region"
              required
              defaultValue=""
              className={cn(CONTROL, "h-12 appearance-none pr-10")}
              {...aria("region", "fx-region")}
            >
              <option value="" disabled>
                {t.regionPlaceholder}
              </option>
              {REGIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r[locale]}
                </option>
              ))}
            </select>
            <Chevron />
          </div>
        </Field>

        <Field id="fx-name" label={t.name} error={err("name")}>
          <input
            id="fx-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={t.namePlaceholder}
            className={cn(CONTROL, "h-12")}
            {...aria("name", "fx-name")}
          />
        </Field>

        <Field id="fx-phone" label={t.phone} error={err("phone")}>
          <input
            id="fx-phone"
            name="phone"
            type="tel"
            required
            inputMode="tel"
            autoComplete="tel"
            placeholder={t.phonePlaceholder}
            className={cn(CONTROL, "h-12")}
            {...aria("phone", "fx-phone")}
          />
        </Field>

        <Field id="fx-city" label={t.city} hint={t.optional}>
          <input
            id="fx-city"
            name="city"
            type="text"
            autoComplete="address-level2"
            placeholder={t.cityPlaceholder}
            className={cn(CONTROL, "h-12")}
          />
        </Field>

        <Field id="fx-address" label={t.address} hint={t.optional}>
          <input
            id="fx-address"
            name="address"
            type="text"
            autoComplete="street-address"
            placeholder={t.addressPlaceholder}
            className={cn(CONTROL, "h-12")}
          />
        </Field>

        <Field
          id="fx-note"
          label={t.note}
          hint={t.optional}
          className="sm:col-span-2"
        >
          <textarea
            id="fx-note"
            name="note"
            rows={2}
            maxLength={1000}
            placeholder={t.notePlaceholder}
            className={cn(CONTROL, "resize-y py-3 leading-relaxed")}
          />
        </Field>
      </div>

      <div className="flex flex-col gap-3">
        <button
          type="submit"
          disabled={isPending}
          data-analytics="business-apply"
          className={cn(
            "inline-flex h-13 min-h-11 items-center justify-center gap-2 rounded-full px-7",
            "bg-green-cta text-[1rem] font-medium text-white shadow-soft",
            "transition-[background-color,box-shadow,transform] duration-150 ease-(--ease-brand)",
            "hover:scale-[1.02] hover:bg-green-deep hover:shadow-lift active:scale-[0.99]",
            "disabled:pointer-events-none disabled:opacity-60",
            "dark:bg-green dark:text-[#04150c] dark:hover:bg-[#26ad6c]",
          )}
        >
          {isPending ? (
            <>
              <span
                aria-hidden
                className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent"
              />
              {t.submitting}
            </>
          ) : (
            t.submit
          )}
        </button>
        <p className="text-[0.75rem] leading-relaxed text-muted">{t.consent}</p>
      </div>
    </form>
  );
}
