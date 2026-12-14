import Image from "next/image";
import { getTranslations, getLocale } from "next-intl/server";
import { MapPin, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SITE } from "@/lib/site";

export default async function Footer() {
  const t = await getTranslations("footer");
  const locale = await getLocale();
  const address = locale === "zh" ? SITE.addressZh : SITE.addressEn;
  const mapsUrl = `https://uri.amap.com/search?keyword=${encodeURIComponent(SITE.addressZh)}`;

  return (
    <footer className="bg-brand text-white">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-14 md:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div className="space-y-3">
          <p className="font-heading text-lg font-bold">{t("visitHeading")}</p>
          {SITE.frontDeskPhone ? (
            <p className="flex items-start gap-2 text-white/90">
              <Phone className="mt-1 size-4 shrink-0" aria-hidden />
              <span className="flex min-w-0 flex-col gap-0.5">
                <span className="text-sm text-white/75">
                  {t("phoneLabel")}{" "}
                  {/* zh run must never wrap mid-word (CJK char-per-line trap) */}
                  <span lang="zh" className="whitespace-nowrap">
                    {t("phoneLabelZh")}
                  </span>
                </span>
                <span className="flex flex-wrap items-center gap-x-2">
                  <a
                    href={`tel:${SITE.frontDeskPhone.landline}`}
                    className="underline underline-offset-4"
                  >
                    {SITE.frontDeskPhone.landline}
                  </a>
                  <span aria-hidden className="text-white/50">/</span>
                  <a
                    href={`tel:${SITE.frontDeskPhone.mobile}`}
                    className="underline underline-offset-4"
                  >
                    {SITE.frontDeskPhone.mobile}
                  </a>
                </span>
              </span>
            </p>
          ) : (
            <p className="flex items-center gap-2 text-white/70">
              <Phone className="size-4 shrink-0" aria-hidden />
              {t("phonePending")}
            </p>
          )}
        </div>

        <div className="space-y-3">
          <p className="font-heading text-lg font-bold">{t("linksHeading")}</p>
          <ul className="space-y-1">
            <li>
              <Link href="/" className="flex min-h-11 items-center text-white/90 underline-offset-4 hover:underline">
                {t("linkHome")}
              </Link>
            </li>
            <li>
              <Link href="/booking" className="flex min-h-11 items-center text-white/90 underline-offset-4 hover:underline">
                {t("linkBooking")}
              </Link>
            </li>
            <li>
              <Link href="/register" className="flex min-h-11 items-center text-white/90 underline-offset-4 hover:underline">
                {t("linkRegister")}
              </Link>
            </li>
            <li>
              <Link href="/timetable" className="flex min-h-11 items-center text-white/90 underline-offset-4 hover:underline">
                {t("linkTimetable")}
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <p className="font-heading text-lg font-bold">{t("bookingHeading")}</p>
          <p className="text-white/90">{t("bookingNote")}</p>
          {SITE.wechatAccount && (
            <p className="text-white/90">
              {t("officialAccount")}:{" "}
              <span lang="zh" className="whitespace-nowrap font-semibold">
                {SITE.wechatAccount}
              </span>
              <span className="block text-sm text-white/70">
                {t("officialAccountPath")}{" "}
                <span lang="zh" className="whitespace-nowrap">
                  {SITE.wechatAccountPath}
                </span>
              </span>
            </p>
          )}
          {/* Instagram: confirmed absent (A11) — never rendered */}
        </div>

        <div className="space-y-3 text-sm text-white/80">
          <p>{t("credit")}</p>
          <p className="text-balance">{t("disclaimer")}</p>
        </div>
      </div>

      {/* Identity row under the columns, inside the blue footer.
          White knockout variant of the logo (footer-logo-white.png) sits
          directly on the brand blue — no tile. Original navy file kept
          for light grounds. */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start gap-4 px-4 py-6 md:flex-row md:items-center md:px-6">
          <Image
            src="/images/brand/footer-logo-white.png"
            alt={t("campusLogoAlt")}
            width={460}
            height={69}
            className="h-auto w-[230px] shrink-0 object-contain"
            priority={false}
          />
          <p className="flex items-start gap-2 text-sm text-white md:ml-auto md:text-right">
            <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden />
            <span className="md:flex md:flex-col md:items-end md:gap-0.5">
              <a
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4"
              >
                {address.replace(/, (?=[^,]+$)/, ",\u00A0")}
              </a>
              <span className="ml-1.5 text-xs text-white/70 md:ml-0">
                ({t("addressLinkLabel")})
              </span>
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
