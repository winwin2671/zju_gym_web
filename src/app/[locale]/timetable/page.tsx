import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";

import { Link } from "@/i18n/navigation";
import Reveal from "@/components/Reveal";
import Timetable from "@/components/Timetable";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("timetableTitle"),
    description: t("timetableDescription"),
    alternates: {
      canonical: `/${locale}/timetable`,
      languages: { en: "/en/timetable", zh: "/zh/timetable" },
    },
  };
}

export default async function TimetablePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("timetable");

  return (
    <>
      <section className="mx-auto max-w-[1200px] px-4 py-12 md:px-6 md:py-16">
        <Reveal>
          {/* Fitness First timetable heading: big, caps, left-aligned */}
          <h1 className="font-heading text-[clamp(30px,5vw,48px)] font-extrabold uppercase leading-[1.05] tracking-tight text-ink">
            {t("title")}
          </h1>
          <p className="mt-2 font-heading text-lg font-semibold text-soft md:text-xl">
            {t("titleZh")}
          </p>
          <p className="mt-4 max-w-[70ch] text-ink/80">{t("sub")}</p>
        </Reveal>

        <Reveal delay={80} className="mt-8">
          <Timetable />
        </Reveal>

        <Reveal delay={120}>
          <p className="mt-10 max-w-[70ch] border-t border-line pt-4 text-sm text-soft">
            {t("note")}
          </p>
          <Link
            href="/register"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-ctl bg-brand px-6 py-2.5 font-semibold text-white transition-colors hover:bg-brand-hover"
          >
            {t("cta")}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
