import { getTranslations } from "next-intl/server";
import { Phone } from "lucide-react";
import { SITE } from "@/lib/site";

const RULE_KEYS = ["r1", "r2", "r3", "r4", "r5", "r6"] as const;

/**
 * Gym rules as a posted code of conduct: numbered clauses in the page
 * locale + companion language, plain numerals in brand blue, no icon
 * circles, no card shell (audit-ai-design-slop, Dec 14). Hotlines close
 * the block as a reference row.
 */
export default async function SafetyBox() {
  const t = await getTranslations("safety");

  return (
    <div className="border-t border-line pt-10">
      <h2 className="font-heading text-2xl font-bold text-brand">
        {t("heading")}
        <span className="ml-2 text-lg font-semibold text-soft">{t("headingZh")}</span>
      </h2>

      <ol className="mt-6 grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
        {RULE_KEYS.map((key, i) => (
          <li key={key} className="flex gap-3">
            <span className="font-heading text-lg font-bold leading-snug text-brand tabular-nums">
              {i + 1}.
            </span>
            <p className="text-sm leading-relaxed text-ink">
              {t(`rules.${key}`)}
              <span className="mt-0.5 block text-[13px] text-soft">
                {t(`companions.${key}`)}
              </span>
            </p>
          </li>
        ))}
      </ol>

      {/* Campus 7×24 hotlines (signage data, Dec 14) */}
      <div className="mt-8 border-t border-line pt-4">
        <p className="flex items-center gap-2 text-sm font-semibold text-ink">
          <Phone className="size-4 shrink-0 text-brand" aria-hidden />
          {t("hotlineHeading")}
        </p>
        <ul className="mt-2 grid gap-1 pl-6 text-sm text-ink sm:grid-cols-2 lg:grid-cols-4">
          <li className="flex min-h-11 flex-wrap items-center gap-x-1.5">
            <span className="text-soft">{t("hotlinePolice")}</span>
            <a
              href={`tel:${SITE.hotlines.police.replace("-", "")}`}
              className="tabular-nums underline underline-offset-4 hover:text-brand"
            >
              {SITE.hotlines.police}
            </a>
          </li>
          <li className="flex min-h-11 flex-wrap items-center gap-x-1.5">
            <span className="text-soft">{t("hotlineEmergency")}</span>
            <a
              href={`tel:${SITE.hotlines.emergency.replace("-", "")}`}
              className="tabular-nums underline underline-offset-4 hover:text-brand"
            >
              {SITE.hotlines.emergency}
            </a>
          </li>
          <li className="flex min-h-11 flex-wrap items-center gap-x-1.5">
            <span className="text-soft">{t("hotlineMedical")}</span>
            <a
              href={`tel:${SITE.hotlines.medical.replace("-", "")}`}
              className="tabular-nums underline underline-offset-4 hover:text-brand"
            >
              {SITE.hotlines.medical}
            </a>
          </li>
          <li className="flex min-h-11 flex-wrap items-center gap-x-1.5">
            <span className="text-soft">{t("hotlineCampus")}</span>
            <a
              href={`tel:${SITE.hotlines.campusService.replace("-", "")}`}
              className="tabular-nums underline underline-offset-4 hover:text-brand"
            >
              {SITE.hotlines.campusService}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
