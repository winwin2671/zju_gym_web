"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { ArrowRight, CalendarX2, FilterX } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { samplePrograms, timetable, slotMinutes } from "@/lib/programs";

const PERIODS = ["any", "morning", "afternoon", "evening"] as const;
type Period = (typeof PERIODS)[number];

const program = (id: string) => samplePrograms.find((p) => p.id === id)!;

function periodOf(start: string): Exclude<Period, "any"> {
  const h = Number(start.split(":")[0]);
  return h < 12 ? "morning" : h < 17 ? "afternoon" : "evening";
}

/**
 * Fitness First timetable pattern (user reference, Dec 14), one venue:
 * labelled Activity + Time-period filters, a day tab strip with per-day
 * counts, and one class card per session (thumb, name, instructor, venue,
 * time, duration, View details). Sessions come from the approved sample
 * schedules only — Friday stays honestly empty; no Club filter (single
 * gymnasium). Day defaults to today after hydration; the week is undated
 * ("sample week") so no invented dates go stale.
 */
export default function Timetable() {
  const t = useTranslations("timetable");
  const tp = useTranslations("home.programs");
  const [day, setDay] = useState(0);
  const [activity, setActivity] = useState("all");
  const [period, setPeriod] = useState<Period>("any");

  // after hydration, open on today (Monday-first index)
  useEffect(() => {
    setDay((new Date().getDay() + 6) % 7);
  }, []);

  const dayCount = useMemo(
    () => timetable.filter((s) => s.day === day).length,
    [day],
  );

  const rows = useMemo(
    () =>
      timetable
        .filter((s) => s.day === day)
        .filter((s) => activity === "all" || s.programId === activity)
        .filter((s) => period === "any" || periodOf(s.start) === period)
        .sort((a, b) => a.start.localeCompare(b.start)),
    [day, activity, period],
  );

  const selectCls =
    "min-h-11 w-full rounded-ctl border border-line bg-white px-3 py-2 font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

  return (
    <div>
      {/* Filters — Activity + Time period (no Club: one gymnasium) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:max-w-[560px]">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">
            {t("filterActivity")}
          </span>
          <select
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            className={selectCls}
          >
            <option value="all">{t("activityAll")}</option>
            {samplePrograms.map((p) => (
              <option key={p.id} value={p.id}>
                {tp(`items.${p.id}.name`)}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-ink">
            {t("filterPeriod")}
          </span>
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as Period)}
            className={selectCls}
          >
            {PERIODS.map((p) => (
              <option key={p} value={p}>
                {t(`period${p.charAt(0).toUpperCase()}${p.slice(1)}`)}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Day strip — sample week, today-highlighted, scrolls on phone */}
      <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <button
          type="button"
          onClick={() => setDay((new Date().getDay() + 6) % 7)}
          className="flex-none rounded-full border-[1.5px] border-brand px-4 py-2.5 font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
        >
          {t("today")}
        </button>
        {t.raw("days").map((d: string, i: number) => (
          <button
            key={d}
            type="button"
            aria-pressed={day === i}
            onClick={() => setDay(i)}
            className={`flex flex-none items-center gap-1.5 rounded-full px-4 py-2.5 font-semibold transition-colors ${
              day === i
                ? "bg-brand text-white"
                : "border border-line bg-white text-ink hover:border-brand hover:text-brand"
            }`}
          >
            {d}
            <span
              className={`rounded-full px-1.5 text-xs tabular-nums ${
                day === i ? "bg-white/20" : "bg-surface text-soft"
              }`}
            >
              {timetable.filter((s) => s.day === i).length}
            </span>
          </button>
        ))}
        <span className="ml-auto hidden flex-none rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-soft sm:block">
          {t("sampleWeek")}
        </span>
      </div>

      {/* Sessions — hairline-divided board, one row per session */}
      {rows.length > 0 ? (
        <ul className="mt-6 border-t border-line">
          {rows.map((slot) => {
            const p = program(slot.programId);
            return (
              <li
                key={`${slot.programId}-${slot.start}`}
                className="flex flex-col gap-3 border-b border-line py-4 transition-colors hover:bg-surface/50 sm:flex-row sm:items-center sm:gap-5"
              >
                <div className="flex min-w-0 flex-1 items-center gap-4">
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-ctl md:size-20">
                    <Image
                      src={p.photo}
                      alt=""
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-heading text-lg font-bold leading-snug text-ink">
                      {tp(`items.${p.id}.name`)}
                      {/* zh companion moves as one unit to the next line (never char-per-line) */}
                      <span className="ml-2 text-sm font-semibold text-soft whitespace-nowrap">
                        {tp(`items.${p.id}.nameZh`)}
                      </span>
                    </span>
                    <span className="mt-1 block text-sm text-soft">
                      {p.location} ·{" "}
                      <span className="whitespace-nowrap">
                        {p.instructor} {tp(`items.${p.id}.instructorZh`)}
                      </span>{" "}
                      <span className="whitespace-nowrap font-medium text-brand">
                        {tp("sampleTag")}
                      </span>
                    </span>
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <span className="text-right">
                    <span className="block tabular-nums font-heading text-base font-bold text-ink">
                      {slot.start}–{slot.end}
                    </span>
                    <span className="block text-sm text-soft">
                      {slotMinutes(slot.start, slot.end)} {t("min")}
                    </span>
                  </span>
                  <Link
                    href={`/programs/${p.id}`}
                    className="inline-flex min-h-11 items-center gap-1 rounded-ctl border-[1.5px] border-brand px-4 py-2 font-semibold text-brand no-underline transition-colors hover:bg-brand hover:text-white"
                  >
                    {tp("viewDetails")}
                    <ArrowRight className="size-4" aria-hidden />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <div className="mt-6 flex flex-col items-center gap-3 border-t border-b border-line py-12 text-center">
          {dayCount === 0 ? (
            <>
              <CalendarX2 className="size-8 text-soft" aria-hidden />
              <p className="font-semibold text-ink">{t("emptyDay")}</p>
              <p className="text-sm text-soft">{t("emptyDayHint")}</p>
            </>
          ) : (
            <>
              <FilterX className="size-8 text-soft" aria-hidden />
              <p className="font-semibold text-ink">{t("emptyFilter")}</p>
              <button
                type="button"
                onClick={() => {
                  setActivity("all");
                  setPeriod("any");
                }}
                className="min-h-11 rounded-ctl border-[1.5px] border-brand px-4 py-2 font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
              >
                {t("clear")}
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
