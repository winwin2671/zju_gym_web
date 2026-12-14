"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { Copy, CircleCheck } from "lucide-react";
import { samplePrograms } from "@/lib/programs";
import { SITE } from "@/lib/site";

const PROGRAM_OPTIONS = ["general", ...samplePrograms.map((p) => p.id)] as const;
const SCHEDULE_OPTIONS = ["any", "weekdayEve", "weekendAm"] as const;

export default function RegisterForm() {
  const t = useTranslations("registerPage");
  const [checked, setChecked] = useState<string[]>([]);
  const [opened, setOpened] = useState(false);
  const [copied, setCopied] = useState(false);
  const [msgCopied, setMsgCopied] = useState(false);
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [composed, setComposed] = useState<string | null>(null);

  const toggle = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
    setErrors((e) => ({ ...e, programs: false }));
  };

  async function copyAddress() {
    try {
      await navigator.clipboard.writeText(SITE.formEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the address itself is selectable text */
    }
  }

  async function copyComposed() {
    if (!composed) return;
    try {
      await navigator.clipboard.writeText(composed);
      setMsgCopied(true);
      setTimeout(() => setMsgCopied(false), 2000);
    } catch {
      /* the block below is a selectable textarea — manual copy still works */
    }
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    // Compose the mailto and let the user's mail app do the sending —
    // this site stores nothing (spec §3.6).
    e.preventDefault();
    const form = e.currentTarget;
    const next: Record<string, boolean> = {};
    if (!(form.elements.namedItem("name") as HTMLInputElement).value.trim())
      next.name = true;
    if (!(form.elements.namedItem("contact") as HTMLInputElement).value.trim())
      next.contact = true;
    if (checked.length === 0) next.programs = true;
    setErrors(next);
    if (Object.keys(next).length > 0) {
      form.querySelector<HTMLElement>("[data-error='true']")?.focus();
      return;
    }

    const data = new FormData(form);
    const programs = checked.map((id) => t(`programs.${id}`)).join(", ");
    const body = [
      `${t("fields.name")}: ${data.get("name") ?? ""}`,
      `${t("fields.contact")}: ${data.get("contact") ?? ""}`,
      `${t("fields.role")}: ${t(`roles.${data.get("role") ?? "student"}`)}`,
      `${t("fields.programs")}: ${programs}`,
      `${t("fields.schedule")}: ${t(`scheduleOptions.${data.get("schedule") ?? "any"}`)}`,
      `${t("fields.instructor")}: ${data.get("instructor") ?? ""}`,
      `${t("fields.message")}: ${data.get("message") ?? ""}`,
    ].join("\n");
    const mailto = `mailto:${SITE.formEmail}?subject=${encodeURIComponent(
      t("mailSubject"),
    )}&body=${encodeURIComponent(body)}`;
    setComposed(body);
    window.location.href = mailto;
    setOpened(true);
  }

  const inputCls = (bad?: boolean) =>
    `min-h-11 w-full rounded-ctl border bg-white px-3 py-2.5 text-base text-ink placeholder:text-soft/70 focus:border-brand ${
      bad ? "border-brand-ring" : "border-line"
    }`;

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="reg-name" className="mb-1.5 block font-semibold text-ink">
            {t("fields.name")} <span aria-hidden className="text-brand">*</span>
          </label>
          <input
            id="reg-name"
            name="name"
            type="text"
            required
            aria-invalid={errors.name ? true : undefined}
            data-error={errors.name ? "true" : undefined}
            className={inputCls(errors.name)}
            autoComplete="name"
          />
          {errors.name && (
            <p className="mt-1 text-sm font-medium text-brand-ring">{t("requiredMsg")}</p>
          )}
        </div>
        <div>
          <label htmlFor="reg-contact" className="mb-1.5 block font-semibold text-ink">
            {t("fields.contact")} <span aria-hidden className="text-brand">*</span>
          </label>
          <input
            id="reg-contact"
            name="contact"
            type="text"
            required
            aria-invalid={errors.contact ? true : undefined}
            data-error={errors.contact ? "true" : undefined}
            className={inputCls(errors.contact)}
          />
          {errors.contact && (
            <p className="mt-1 text-sm font-medium text-brand-ring">{t("requiredMsg")}</p>
          )}
        </div>
      </div>

      <fieldset>
        <legend className="mb-1.5 font-semibold text-ink">
          {t("fields.role")} <span aria-hidden className="text-brand">*</span>
        </legend>
        <div className="flex flex-wrap gap-4">
          {(["student", "staff", "other"] as const).map((role, i) => (
            <label key={role} className="flex min-h-11 cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="role"
                value={role}
                defaultChecked={i === 0}
                required
                className="size-4 accent-[#003F88]"
              />
              {t(`roles.${role}`)}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset data-error={errors.programs ? "true" : undefined}>
        <legend className="mb-1.5 font-semibold text-ink">
          {t("fields.programs")} <span aria-hidden className="text-brand">*</span>
        </legend>
        <div className="grid gap-1 sm:grid-cols-2">
          {PROGRAM_OPTIONS.map((id) => (
            <label key={id} className="flex min-h-11 cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                checked={checked.includes(id)}
                onChange={() => toggle(id)}
                className="size-4 accent-[#003F88]"
              />
              <span className="text-ink">
                {t(`programs.${id}`)}
                {id !== "general" && (
                  <span className="ml-1 text-xs italic text-soft">{t("sampleTag")}</span>
                )}
              </span>
            </label>
          ))}
        </div>
        {errors.programs && (
          <p className="mt-1 text-sm font-medium text-brand-ring">{t("programsRequired")}</p>
        )}
      </fieldset>

      <div>
        <label htmlFor="reg-schedule" className="mb-1.5 block font-semibold text-ink">
          {t("fields.schedule")}
        </label>
        <select id="reg-schedule" name="schedule" defaultValue="any" className={inputCls()}>
          {SCHEDULE_OPTIONS.map((id) => (
            <option key={id} value={id}>
              {t(`scheduleOptions.${id}`)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="reg-instructor" className="mb-1.5 block font-semibold text-ink">
          {t("fields.instructor")}
        </label>
        <input id="reg-instructor" name="instructor" type="text" className={inputCls()} />
      </div>

      <div>
        <label htmlFor="reg-message" className="mb-1.5 block font-semibold text-ink">
          {t("fields.message")}
        </label>
        <textarea id="reg-message" name="message" rows={4} className={inputCls()} />
      </div>

      <p className="text-sm text-soft">{t("preSubmitHint")}</p>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center justify-center rounded-ctl bg-brand px-8 py-2.5 font-semibold text-white transition-colors hover:bg-brand-hover"
        >
          {opened ? t("submitOpened") : t("submit")}
        </button>
        <span className="text-sm text-soft">{t("requiredLegend")}</span>
      </div>

      {/* Recovery path: the composed message stays available for manual copy
          if the mail app never opens (no backend, by scope) */}
      {opened && composed && (
        <div className="rounded-ctl border border-line p-4">
          <p className="flex flex-wrap items-center justify-between gap-2 font-semibold text-brand">
            {t("recapTitle")}
            <button
              type="button"
              onClick={copyComposed}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-ctl border border-brand px-3 text-sm transition-colors hover:bg-white"
            >
              {msgCopied ? (
                <>
                  <CircleCheck className="size-4" aria-hidden />
                  {t("copied")}
                </>
              ) : (
                <>
                  <Copy className="size-4" aria-hidden />
                  {t("copyMessage")}
                </>
              )}
            </button>
          </p>
          <textarea
            readOnly
            rows={7}
            value={`${t("mailSubject")}\n\n${composed}`}
            aria-label={t("recapTitle")}
            className="mt-2 w-full rounded-ctl border border-line bg-white p-3 text-sm text-ink"
            onFocus={(e) => e.currentTarget.select()}
          />
          <p className="mt-2 text-sm text-soft">{t("recapNote")}</p>
        </div>
      )}

      <div className="space-y-2 border-t border-line pt-4">
        <p className="text-sm text-soft">{t("sentNote")}</p>
        <p className="flex flex-wrap items-center gap-3 text-sm text-soft">
          {t("emailFallback")}
          <span className="break-all font-semibold text-brand">{SITE.formEmail}</span>
          <button
            type="button"
            onClick={copyAddress}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-ctl border border-line px-3 text-sm font-semibold text-brand transition-colors hover:border-brand"
          >
            {copied ? (
              <>
                <CircleCheck className="size-4" aria-hidden />
                {t("copied")}
              </>
            ) : (
              <>
                <Copy className="size-4" aria-hidden />
                {t("copyAddress")}
              </>
            )}
          </button>
        </p>
      </div>
    </form>
  );
}
