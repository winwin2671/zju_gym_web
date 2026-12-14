import type { Metadata } from "next";
import { setRequestLocale, getTranslations } from "next-intl/server";
import Reveal from "@/components/Reveal";
import RegisterForm from "@/components/RegisterForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    title: t("registerTitle"),
    description: t("registerDescription"),
    alternates: {
      canonical: `/${locale}/register`,
      languages: { en: "/en/register", zh: "/zh/register" },
    },
  };
}

export default async function RegisterPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("registerPage");

  return (
    <section className="bg-surface/60">
      <div className="mx-auto max-w-[720px] px-4 py-12 md:px-6 md:py-16">
        <Reveal>
          <h1 className="font-heading text-[clamp(28px,5vw,38px)] font-bold leading-tight text-brand">
            {t("title")}
            <span className="mt-1 block text-[0.6em] font-semibold text-soft">
              {t("titleZh")}
            </span>
          </h1>
          <p className="mt-4 max-w-[62ch] text-lg text-ink">{t("intro")}</p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-8 rounded-card border border-line bg-white p-6 md:p-8">
            <RegisterForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
