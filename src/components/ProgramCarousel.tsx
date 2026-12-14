"use client";

import { useEffect, useRef, useState, type TransitionEvent } from "react";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProgramCard from "./ProgramCard";
import { samplePrograms } from "@/lib/programs";

const N = samplePrograms.length;

/* Slot widths as % of the track (= viewport width). The featured slot is
   wider, so the centre card enlarges as it arrives (Fitness First look). */
const W_ACTIVE = 39;
const W_IDLE = 30;

/* Infinite loop: the track is [N-2, N-1, 0…N-1, 0, 1] — two clone cards
   on each side so the three-card window is always populated while
   wrapping. Real cards live at slots 2…N+1; after a slide lands on a
   clone, the track silently snaps (no transition, no visual change) to
   the mirrored real card. */
const SLOTS = [
  (N - 2) % N,
  N - 1,
  ...samplePrograms.map((_, i) => i),
  0,
  1 % N,
];
const REAL_START = 2;
const REAL_END = REAL_START + N - 1; // last real slot
const MIN_POS = 1;
const MAX_POS = SLOTS.length - 2;

const EASE = "[transition-timing-function:cubic-bezier(0.22,0.61,0.36,1)]";

/**
 * Fitness First classes slider (user reference, Dec 14): five cards on one
 * sliding track, centre card featured/enlarged, cards touching, white
 * circular arrows overlapping the outer card edges at the row's vertical
 * middle. Slides forever in both directions (clone-based infinite loop),
 * always showing three cards. Percentage-only math; phone: featured card
 * alone. Arrow keys and touch swipes also drive it; visible n/N counter.
 */
export default function ProgramCarousel() {
  const t = useTranslations("home.programs");
  const [pos, setPos] = useState(REAL_START);
  const [snap, setSnap] = useState(false);
  // The featured slot is w-full below md and 39% above — the centering math
  // must use whichever width is live (foldables sit right at this breakpoint).
  const [activeW, setActiveW] = useState(W_ACTIVE);
  const swipeX = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setActiveW(mq.matches ? W_ACTIVE : 100);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const go = (d: 1 | -1) =>
    setPos((p) => Math.min(MAX_POS, Math.max(MIN_POS, p + d)));

  // When a slide lands on a clone, jump without transition to its real twin.
  const onLand = (e: TransitionEvent<HTMLDivElement>) => {
    if (e.propertyName !== "transform" || e.target !== e.currentTarget) return;
    if (pos > MIN_POS && pos < MAX_POS) return;
    setSnap(true);
    setPos((p) => (p <= MIN_POS ? p + N : p - N));
    requestAnimationFrame(() => requestAnimationFrame(() => setSnap(false)));
  };

  // translateX (% of the track's own width) that centres the active slot
  const tx = 50 - (pos * W_IDLE + activeW / 2);

  const arrowCls =
    "absolute z-20 flex size-14 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brand shadow-md ring-1 ring-black/5 transition hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={t("carouselLabel")}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        else if (e.key === "ArrowRight") go(1);
      }}
      onPointerDown={(e) => {
        swipeX.current = e.clientX;
      }}
      onPointerUp={(e) => {
        if (swipeX.current === null) return;
        const dx = e.clientX - swipeX.current;
        swipeX.current = null;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="relative mx-auto w-[92%] md:w-full">
        {/* viewport — arrows live outside it so overflow-hidden can't clip them */}
        <div className="overflow-hidden touch-pan-y">
          <div
            className={`flex items-center ${snap ? "" : `transition-transform duration-500 ${EASE}`}`}
            style={{ transform: `translateX(${tx}%)` }}
            onTransitionEnd={onLand}
          >
            {SLOTS.map((programIndex, s) => {
              const featured = s === pos;
              const real = s >= REAL_START && s <= REAL_END; // clones stay out of the tab order
              return (
                <div
                  key={s}
                  className={`flex-none ${snap ? "" : `transition-[width] duration-500 ${EASE}`} ${
                    featured
                      ? "z-10 w-full md:w-[39%]"
                      : "w-[30%] md:w-[30%]"
                  }`}
                >
                  <ProgramCard
                    program={samplePrograms[programIndex]}
                    featured={featured}
                    interactive={real}
                  />
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label={t("prev")}
          className={`${arrowCls} left-0 top-1/2 -translate-x-1/2`}
        >
          <ChevronLeft className="size-6" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label={t("next")}
          className={`${arrowCls} right-0 top-1/2 translate-x-1/2`}
        >
          <ChevronRight className="size-6" aria-hidden />
        </button>
      </div>

      {/* visible position for sighted users; polite announcement for SR */}
      <p aria-live="polite" className="mt-4 text-center text-sm font-semibold text-soft tabular-nums">
        {`${((pos - REAL_START + N) % N) + 1} / ${N}`}
      </p>
    </div>
  );
}
