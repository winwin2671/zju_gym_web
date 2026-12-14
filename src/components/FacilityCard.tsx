import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { Clock } from "lucide-react";
import type { Facility } from "@/lib/facilities";
import BookLink from "./BookLink";

export default async function FacilityCard({ facility }: { facility: Facility }) {
  const t = await getTranslations("home.facilities");

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(0,63,136,0.12)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={facility.photo}
          alt={t(`items.${facility.id}.name`)}
          fill
          sizes="(max-width: 559px) 100vw, (max-width: 899px) 50vw, 380px"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute bottom-2 left-2 rounded-ctl bg-brand px-2.5 py-1 text-xs font-semibold text-white">
          {facility.location || t("labels.outdoorTag")}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-heading text-lg font-semibold text-ink">
          {t(`items.${facility.id}.name`)}
          {/* block companion: inline placement orphaned the last CJK
              character when the pair exceeded the card width */}
          <span className="block text-sm font-medium text-soft">
            {t(`items.${facility.id}.nameZh`)}
          </span>
        </h3>

        <dl className="space-y-0.5 text-sm text-ink">
          {facility.alwaysOpen ? (
            <div className="flex items-center gap-2">
              <Clock className="size-4 shrink-0 text-brand" aria-hidden />
              <dt className="sr-only">{t("labels.alwaysOpen")}</dt>
              <dd className="font-semibold">{t("labels.alwaysOpen")}</dd>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2">
                <Clock className="size-4 shrink-0 text-brand" aria-hidden />
                <dt className="sr-only">{t("labels.weekdays")}</dt>
                <dd>
                  <span className="text-soft">{t("labels.weekdays")}</span>{" "}
                  {facility.weekday}
                  {facility.hoursTbc && (
                    <span className="ml-1 text-soft italic">{t("labels.tbc")}</span>
                  )}
                </dd>
              </div>
              <div className="flex items-center gap-2 pl-6">
                <dt className="sr-only">{t("labels.weekends")}</dt>
                <dd>
                  <span className="text-soft">{t("labels.weekends")}</span>{" "}
                  {facility.weekend}
                  {facility.hoursTbc && (
                    <span className="ml-1 text-soft italic">{t("labels.tbc")}</span>
                  )}
                </dd>
              </div>
            </>
          )}
        </dl>

        <p className="text-sm text-soft">{t(`items.${facility.id}.note`)}</p>

        <div className="mt-auto pt-2">
          {/* walk-in note stays visually neutral — not the Book action's look (F5) */}
          {facility.noBooking ? (
            <p className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-soft">
              {t("labels.walkIn")}
            </p>
          ) : (
            <BookLink variant="link" />
          )}
        </div>
      </div>
    </article>
  );
}
