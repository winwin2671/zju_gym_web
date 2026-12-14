import { setRequestLocale, getTranslations } from "next-intl/server";
import { ChevronDown, ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import { facilities, facilityGroups } from "@/lib/facilities";
import { samplePrograms } from "@/lib/programs";
import Reveal from "@/components/Reveal";
import FacilityCard from "@/components/FacilityCard";
import SafetyBox from "@/components/SafetyBox";
import GroupChips from "@/components/GroupChips";
import TodayHours from "@/components/TodayHours";
import HeroPhoto from "@/components/HeroPhoto";
import ProgramCarousel from "@/components/ProgramCarousel";

const SHORT_STEPS = ["s1", "s2", "s3", "s4"] as const;

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  const stats = [
    { n: "15", key: "facilities" },
    { n: "11", key: "sports" },
    { n: "25", key: "pool" },
    { n: String(samplePrograms.length), key: "classes" },
  ] as const;

  return (
    <>
      {/* ── 2 · Hero (design-plan §4) ─────────────────────────────── */}
      <section className="relative flex min-h-[70dvh] flex-col justify-end overflow-hidden md:min-h-[60dvh]">
        <HeroPhoto />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-brand/85 via-brand/55 to-brand/15"
        />
        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-16 pt-32 md:px-6 md:pb-20">
          <h1 className="hero-enter font-heading text-[clamp(30px,6vw,44px)] font-bold leading-[1.15] text-white">
            {t("hero.title")}
            <span className="mt-1 block text-[0.62em] font-semibold text-white/90">
              {t("hero.titleZh")}
            </span>
          </h1>
          <p className="hero-enter hero-enter-l2 mt-4 max-w-[56ch] text-lg text-white/95">
            {t("hero.line")}
          </p>
          <div className="hero-enter hero-enter-l3 mt-6 flex flex-wrap gap-4">
            <a
              href="#facilities"
              className="inline-flex min-h-11 items-center gap-2 rounded-ctl bg-white px-6 py-2.5 font-semibold text-brand transition-colors hover:bg-surface"
            >
              {t("hero.ctaFacilities")}
              <ChevronDown className="size-4" aria-hidden />
            </a>
            <Link
              href="/booking"
              className="inline-flex min-h-11 items-center gap-2 rounded-ctl border-[1.5px] border-white px-6 py-2.5 font-semibold text-white transition-colors hover:bg-white/10"
            >
              {t("hero.ctaBooking")}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>

        {/* Stats band pinned to the hero's bottom edge */}
        <div className="relative bg-brand/80 backdrop-blur-[2px]">
          <dl className="mx-auto grid max-w-[1200px] grid-cols-2 gap-y-2 px-4 py-4 md:grid-cols-4 md:px-6">
            {stats.map((s) => (
              <div key={s.key} className="flex flex-col items-center gap-0.5 text-center">
                <dt className="order-2 text-sm font-medium text-white/85">
                  {t(`hero.stats.${s.key}`)}
                </dt>
                <dd className="order-1 font-heading text-2xl font-bold text-white md:text-3xl">
                  {s.n}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ── 3 · Opening hours strip ───────────────────────────────── */}
      <section className="border-y border-line bg-surface/60">
        <div className="mx-auto max-w-[1200px] px-4 py-8 md:px-6">
          <Reveal>
            <h2 className="font-heading text-xl font-bold text-brand">
              {t("hours.heading")}
              <span className="ml-2 text-base font-semibold text-soft">
                {t("hours.headingZh")}
              </span>
            </h2>
            <TodayHours />
            <dl className="mt-3 grid gap-x-10 gap-y-3 md:grid-cols-2">
              <div className="text-ink">
                <dt className="font-semibold">{t("hours.majorLabel")}</dt>
                <dd className="tabular-nums text-balance">{t("hours.major")}</dd>
              </div>
              <div className="text-ink">
                <dt className="font-semibold">{t("hours.poolLabel")}</dt>
                <dd className="tabular-nums text-balance">{t("hours.pool")}</dd>
              </div>
            </dl>
            <p className="mt-4 border-t border-line pt-3 text-sm text-soft">
              {t.rich("hours.updated", {
                zh: (chunks) => (
                  <span lang="zh" className="whitespace-nowrap">
                    {chunks}
                  </span>
                ),
              })}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── 5 · Facilities ────────────────────────────────────────── */}
      <section id="facilities" className="mx-auto max-w-[1200px] px-4 py-14 md:px-6 md:py-16">
        <Reveal>
          <h2 className="font-heading text-2xl font-bold text-brand md:text-3xl">
            {t("facilitiesPage.heading")}
            <span className="ml-2 text-xl font-semibold text-soft">
              {t("facilitiesPage.headingZh")}
            </span>
          </h2>
          <p className="mt-2 max-w-[60ch] text-soft">{t("facilitiesPage.intro")}</p>
        </Reveal>

        {/* sticky lives on Reveal itself: a sticky div inside Reveal's
            wrapper has no taller containing block and never sticks (N1) */}
        <Reveal
          delay={60}
          className="sticky top-[72px] z-30 -mx-4 mt-6 bg-white/95 px-4 py-2 backdrop-blur md:-mx-6 md:px-6"
        >
          <div className="border-b border-line pb-2">
            <GroupChips />
          </div>
        </Reveal>

        {facilityGroups.map((g) => (
          <div key={g.id} id={g.anchor} className="mt-12">
            <Reveal>
              <h3 className="font-heading text-xl font-bold text-ink">
                {t(`facilities.groups.${g.id}`)}
                <span className="ml-2 text-base font-medium text-soft">
                  {t(`facilities.groups.${g.id}Zh`)}
                </span>
              </h3>
            </Reveal>
            <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {facilities
                .filter((f) => f.group === g.id)
                .map((f, fi) => (
                  <Reveal key={f.id} delay={fi * 60} className="h-full">
                    <FacilityCard facility={f} />
                  </Reveal>
                ))}
            </div>
          </div>
        ))}
      </section>

      {/* ── 6 · Programs (Fitness First slider — spec §3.4) ───────── */}
      <section className="bg-surface">
        <div className="mx-auto max-w-[1200px] px-4 py-10 md:px-6 md:py-12">
          <Reveal className="text-center">
            <h2 className="font-heading text-[clamp(30px,4vw,44px)] font-extrabold uppercase leading-[1.05] tracking-tight text-ink">
              {t("programs.heading")}
              <span className="ml-3 align-middle font-heading text-base font-semibold normal-case tracking-normal text-soft md:text-lg">
                {t("programs.headingZh")}
              </span>
              <span className="ml-3 inline-flex min-h-9 items-center rounded-full border border-line bg-white px-3 align-middle text-xs font-semibold normal-case tracking-normal text-soft">
                {t("programs.badge")}
              </span>
            </h2>
            <p className="mx-auto mt-3 max-w-[70ch] text-ink/80">{t("programs.intro")}</p>
          </Reveal>
          <div className="mt-8">
            <ProgramCarousel />
            <div className="mt-6 text-center">
              <Link
                href="/timetable"
                className="inline-flex min-h-11 items-center gap-2 rounded-ctl border-[1.5px] border-brand px-5 py-2 font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
              >
                {t("programs.timetableLink")}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7 · How to book (short) ───────────────────────────────── */}
      <section className="mx-auto max-w-[1200px] px-4 py-14 md:px-6 md:py-16">
        <Reveal>
          <h2 className="font-heading text-2xl font-bold text-brand md:text-3xl">
            {t("bookingShort.heading")}
            <span className="ml-2 text-xl font-semibold text-soft">
              {t("bookingShort.headingZh")}
            </span>
          </h2>
        </Reveal>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SHORT_STEPS.map((key, i) => (
            <Reveal key={key} delay={i * 60}>
              <li className="flex h-full flex-col gap-2 rounded-card border border-line bg-white p-5">
                <span className="flex size-8 items-center justify-center rounded-full bg-brand font-heading text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p className="font-semibold text-ink">{t(`bookingShort.${key}`)}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <Reveal delay={120}>
          <div className="mt-8">
            <Link
              href="/booking"
              className="inline-flex min-h-11 items-center gap-2 rounded-ctl bg-brand px-6 py-2.5 font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              {t("bookingShort.cta")}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ── 8 · Safety ────────────────────────────────────────────── */}
      <section className="mx-auto max-w-[1200px] px-4 pb-16 md:px-6">
        <Reveal>
          <SafetyBox />
        </Reveal>
      </section>
    </>
  );
}
