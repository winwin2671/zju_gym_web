"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { ScanLine } from "lucide-react";
import { SITE } from "@/lib/site";

/**
 * The mini program QR — real image once Thalakorn supplies it (A2),
 * designed placeholder tile until then (spec §6.1).
 *
 * Client component: it renders inside the BookLink modal (client) and on
 * the server-rendered booking page — both work from here.
 */
export default function QRPanel({ size = 200 }: { size?: number }) {
  const t = useTranslations("placeholders");

  if (SITE.qrImage) {
    return (
      <Image
        src={SITE.qrImage}
        alt={t("qrAlt")}
        width={size}
        height={size}
        className="rounded-card border border-line bg-white p-2"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={t("qrAlt")}
      style={{ width: size, height: size }}
      className="flex flex-col items-center justify-center gap-2 rounded-card border-2 border-dashed border-brand bg-surface px-4 text-center"
    >
      <ScanLine className="size-8 text-brand" aria-hidden />
      <p className="text-sm font-semibold text-brand">{t("qrPending")}</p>
      <p className="text-xs text-soft">{t("qrPendingZh")}</p>
    </div>
  );
}
