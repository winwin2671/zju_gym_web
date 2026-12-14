import Image from "next/image";
import { useTranslations } from "next-intl";
import Reveal from "./Reveal";

const STEP_IDS = ["s1", "s2", "s3", "s4", "s5", "s6", "s7"] as const;

const SHOT_KEYS = [
  "home-tap-swimming",
  "pool-page-tap-book",
  "choose-date-and-time",
  "confirm-order",
  "id-and-pay",
  "my-tickets",
  "entry-qr",
] as const;

export default function BookingSteps() {
  const t = useTranslations("bookingPage");

  return (
    <ol className="space-y-12 md:space-y-16">
      {STEP_IDS.map((id, i) => {
        const shot = `/images/booking/step${i + 1}-${SHOT_KEYS[i]}.png`;
        const textLeft = i % 2 === 1;
        return (
          // One Reveal per step (as="li" keeps ol>li valid): each step is at
          // most a screen tall, so the observer always fires on any viewport
          // (a single Reveal around the whole list never fired on phones).
          <Reveal as="li" key={id} className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
            <div className={textLeft ? "md:order-2" : "md:order-1"}>
              <Image
                src={shot}
                alt={t(`${id}.alt`)}
                width={320}
                height={560}
                sizes="(max-width: 767px) 100vw, 320px"
                className="mx-auto w-full max-w-[320px] rounded-card border border-line bg-white p-2 shadow-sm md:mx-0"
              />
            </div>
            <div className={textLeft ? "md:order-1" : "md:order-2"}>
              <p className="flex items-center gap-3">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand font-heading text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span className="font-heading text-lg font-semibold text-brand">
                  {t(`${id}.title`)}
                </span>
              </p>
              <p className="mt-2 max-w-[52ch] text-ink">
                {t.rich(`${id}.body`, {
                  zh: (chunks) => (
                  <span lang="zh" className="whitespace-nowrap">
                    {chunks}
                  </span>
                ),
                })}
              </p>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
