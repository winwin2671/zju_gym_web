import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Reveal from "@/components/Reveal";
import QRPanel from "@/components/QRPanel";
import BookingSteps from "@/components/BookingSteps";
import BookLink from "@/components/BookLink";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("bookingTitle"),
    description: t("bookingDescription"),
    alternates: {
      canonical: `/${locale}/booking`,
      languages: { en: "/en/booking", zh: "/zh/booking" },
    },
  };
}

export default async function BookingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("bookingPage");

  const goodToKnow = ["g1", "g2", "g3", "g4", "g5", "g6"] as const;

  return (
    <>
      {/* Intro band */}
      <section className="bg-surface">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-8 px-4 py-12 md:flex-row md:items-center md:px-6 md:py-14">
          <div className="flex-1">
            <h1 className="font-heading text-[clamp(28px,5vw,38px)] font-bold leading-tight text-brand">
              {t("title")}
              <span className="mt-1 block text-[0.6em] font-semibold text-soft">
                {t("titleZh")}
              </span>
            </h1>
            <p className="mt-4 max-w-[60ch] text-lg text-ink">{t("line")}</p>
          </div>
          <div className="flex flex-col items-center gap-3">
            <QRPanel size={190} />
            <p className="max-w-[220px] text-center text-sm text-soft">{t("qrCaption")}</p>
            <BookLink />
          </div>
        </div>
      </section>

      {/* The 7 steps */}
      <section className="mx-auto max-w-[1200px] px-4 py-14 md:px-6 md:py-16">
        <h2 className="sr-only">{t("stepsHeading")}</h2>
        <Reveal>
          {/* plain intro block, no card shell, no icon circle */}
          <div className="mb-10 max-w-[70ch] border-t-2 border-brand pt-4">
            <p className="font-heading text-lg font-semibold text-brand">
              {t("wechatBox.heading")}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink">
              {t("wechatBox.line1")}
            </p>
            <p className="mt-1 text-sm leading-relaxed text-soft">
              {t("wechatBox.line2")}
            </p>
          </div>
        </Reveal>
        {/* Each step carries its own reveal (inside BookingSteps) — a single
            wrapper around the whole list never fired on phone viewports */}
        <BookingSteps />
      </section>

      {/* Good to know — flat band like the hours strip, no nested box */}
      <section className="border-y border-line bg-surface/60">
        <div className="mx-auto max-w-[1200px] px-4 py-14 md:px-6 md:py-16">
          <Reveal>
            <h2 className="font-heading text-2xl font-bold text-brand">
              {t("goodToKnow.heading")}
              <span className="ml-2 text-lg font-semibold text-soft">
                {t("goodToKnow.headingZh")}
              </span>
            </h2>
            <ul className="mt-5 grid gap-x-8 gap-y-3 md:grid-cols-2">
              {goodToKnow.map((key) => (
                <li key={key} className="flex items-start gap-2.5 text-ink">
                  <span
                    aria-hidden
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-brand"
                  />
                  {/* One wrapper so the rich-text span stays INLINE.
                      As a direct flex child it could shrink to one CJK
                      character wide, stacking 资讯 vertically. */}
                  <span>
                    {t.rich(`goodToKnow.${key}`, {
                      zh: (chunks) => (
                        <span lang="zh" className="whitespace-nowrap">
                          {chunks}
                        </span>
                      ),
                    })}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-8 flex flex-col items-center gap-3">
              <QRPanel size={160} />
              <Link
                href="/register"
                className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-ctl border-[1.5px] border-brand px-6 py-2.5 font-semibold text-brand transition-colors hover:bg-white"
              >
                {t("registerCta")}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
