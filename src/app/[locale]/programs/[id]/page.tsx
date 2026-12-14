import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { setRequestLocale, getTranslations } from "next-intl/server";
import {
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { samplePrograms, scheduleLabel } from "@/lib/programs";
import Reveal from "@/components/Reveal";

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    samplePrograms.map((p) => ({ locale, id: p.id })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale, id } = await params;
  const program = samplePrograms.find((p) => p.id === id);
  if (!program) return {};
  const t = await getTranslations({ locale, namespace: "home.programs" });
  const title = t(`items.${id}.name`);
  return {
    title,
    description: t(`items.${id}.desc`),
    alternates: {
      canonical: `/${locale}/programs/${id}`,
      languages: Object.fromEntries(
        routing.locales.map((l) => [l, `/${l}/programs/${id}`]),
      ),
    },
  };
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const program = samplePrograms.find((p) => p.id === id);
  if (!program) notFound();

  const t = await getTranslations("home.programs");
  const tt = await getTranslations("timetable");
  // localized schedule line (zh pages get 周二和周四, not "Tue & Thu")
  const schedule = scheduleLabel(
    id,
    tt.raw("days") as string[],
    locale === "zh" ? "和" : " & ",
  );

  const facts = [
    { label: t("detail.schedule"), value: schedule, sample: true },
    { label: t("detail.instructor"), value: `${program.instructor} ${t(`items.${id}.instructorZh`)}`, sample: true },
    { label: t("detail.level"), value: t(`items.${id}.level`), sample: false },
    { label: t("detail.location"), value: program.location, sample: false },
  ];

  return (
    <>
      {/* Photo hero in the facility where the program runs */}
      <section className="relative flex min-h-[46dvh] flex-col justify-end overflow-hidden">
        <Image
          src={program.photo}
          alt={t(`items.${id}.name`)}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-brand/85 via-brand/55 to-brand/15"
        />
        <div className="relative mx-auto w-full max-w-[1200px] px-4 pb-10 pt-28 md:px-6">
          <h1 className="hero-enter font-heading text-[clamp(28px,5vw,40px)] font-bold leading-[1.15] text-white">
            {t(`items.${id}.name`)}
            <span className="mt-1 block text-[0.6em] font-semibold text-white/90">
              {t(`items.${id}.nameZh`)}
            </span>
          </h1>
        </div>
      </section>

      <section className="bg-surface/60">
        <div className="mx-auto max-w-[900px] px-4 py-12 md:px-6 md:py-16">
          <Reveal>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand hover:text-brand-hover"
            >
              <ArrowLeft className="size-4" aria-hidden />
              {t("detail.back")}
            </Link>
          </Reveal>

          <Reveal delay={60}>
            {/* plain definition grid on the band, no card shell, no icon circles */}
            <dl className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {facts.map(({ label, value, sample }) => (
                <div key={label} className="border-t border-line py-3.5">
                  <dt className="text-sm font-semibold text-soft">{label}</dt>
                  <dd className="tabular-nums font-semibold text-ink">
                    {value}
                    {sample && (
                      <span className="ml-1.5 text-xs italic font-normal text-soft">
                        {t("detail.sampleNote")}
                      </span>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-8">
              <h2 className="font-heading text-xl font-bold text-brand">
                {t("detail.about")}
                <span className="ml-2 text-base font-semibold text-soft">
                  {t("detail.aboutZh")}
                </span>
              </h2>
              <p className="mt-3 max-w-[70ch] leading-relaxed text-ink">
                {t(`items.${id}.desc`)}
              </p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/register"
                className="inline-flex min-h-11 items-center gap-2 rounded-ctl bg-brand px-6 py-2.5 font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                {t("detail.cta")}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
