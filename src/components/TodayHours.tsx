"use client";

import { useEffect, useState } from "react";
import { useTranslations, useLocale } from "next-intl";

const POOL = { weekday: "17:30–21:00", weekend: "13:30–21:00" };
const MOST = { weekday: "13:00–22:00", weekend: "09:00–22:00" };

/* Weekend-ness is decided in the Gymnasium's timezone, not the device's:
   an arriving student's phone may still be on a US/EU clock (F9). */
const TZ = "Asia/Shanghai";
const EN_WEEKEND = new Set(["Sat", "Sun"]);
const ZH_WEEKEND = new Set(["周六", "周日"]);

/**
 * Today-aware hours line (real data, computed client-side): answers
 * "is it open tonight?" without making the visitor parse the weekly grid.
 * Plain text on the section band, no chip, no icon, no dot-joins.
 * SSR reserves the line's height so hydration never shifts the strip.
 */
export default function TodayHours() {
  const t = useTranslations("home");
  const locale = useLocale();
  const [today, setToday] = useState<{ label: string; most: string; pool: string } | null>(
    null,
  );

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat(locale === "zh" ? "zh-CN" : "en-GB", {
      weekday: "short",
      timeZone: TZ,
    });
    const label = fmt.format(new Date());
    const weekend = (locale === "zh" ? ZH_WEEKEND : EN_WEEKEND).has(label);
    setToday({
      label,
      most: weekend ? MOST.weekend : MOST.weekday,
      pool: weekend ? POOL.weekend : POOL.weekday,
    });
  }, [locale]);

  if (!today) return <p className="mt-3 min-h-[52px] md:min-h-6" aria-hidden />;

  return (
    <p className="tabular-nums mt-3 font-semibold text-brand">
      {t("hours.todayLine", { day: today.label, most: today.most, pool: today.pool })}{" "}
      <span className="font-normal text-xs text-soft">
        {t("hours.todayCaveat")}
      </span>
    </p>
  );
}
