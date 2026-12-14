import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { scheduleLabel, type SampleProgram } from "@/lib/programs";

/**
 * Program card — Fitness First class-card anatomy (user reference, Dec 14):
 * 4:3 photo with bottom gradient + category label bottom-right (caps, white),
 * white caption panel with centered class name + "View details" link.
 * Sharp corners per the reference (recorded as a guide deviation).
 * Client component: rendered inside the client carousel.
 * `interactive={false}` removes clone cards from the tab order (F2).
 */
export default function ProgramCard({
  program,
  featured = false,
  interactive = true,
}: {
  program: SampleProgram;
  featured?: boolean;
  interactive?: boolean;
}) {
  const t = useTranslations("home.programs");
  const tt = useTranslations("timetable");
  const locale = useLocale();
  const schedule = scheduleLabel(
    program.id,
    tt.raw("days") as string[],
    locale === "zh" ? "和" : " & ",
  );

  return (
    <Link
      href={`/programs/${program.id}`}
      tabIndex={interactive ? undefined : -1}
      aria-hidden={interactive ? undefined : true}
      className="group flex flex-col bg-white no-underline"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={program.photo}
          alt={t(`items.${program.id}.name`)}
          fill
          sizes={featured ? "(max-width: 767px) 90vw, 450px" : "350px"}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        {/* bottom-up dark gradient so the label reads (reference treatment) */}
        <span
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/75 to-transparent"
        />
        <span className="absolute bottom-3 right-3 text-right text-sm font-bold uppercase tracking-wide text-white">
          {t(`items.${program.id}.level`)}
          <span className="block text-xs font-medium text-white">
            {schedule} · {t("sampleTag")}
          </span>
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center gap-0.5 bg-white px-4 py-3.5 text-center">
        <h3
          className={`font-heading font-extrabold uppercase leading-tight text-ink ${
            featured ? "text-xl md:text-2xl" : "text-base"
          }`}
        >
          {t(`items.${program.id}.name`)}
        </h3>
        <p className="text-[13px] font-medium text-soft">
          {t(`items.${program.id}.nameZh`)}
        </p>
        <p className="mt-1 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-brand">
          {t("viewDetails")}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
        </p>
      </div>
    </Link>
  );
}
