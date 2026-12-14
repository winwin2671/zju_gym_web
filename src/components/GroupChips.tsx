"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const GROUPS = [
  { key: "all", anchor: "facilities" },
  { key: "gym-a", anchor: "gym-a" },
  { key: "gym-b", anchor: "gym-b" },
  { key: "outdoor", anchor: "outdoor" },
] as const;

/**
 * Group anchor chips (design-plan §3.2): text-only jump links with a
 * scroll-spy active state. The row sticks under the header while the
 * (very tall) facilities section scrolls, and the spy falls back to
 * "all" above the first group so the state never lies.
 */
export default function GroupChips() {
  const t = useTranslations("home");
  const [active, setActive] = useState<string>("all");

  useEffect(() => {
    const ids = ["gym-a", "gym-b", "outdoor"];
    const io = new IntersectionObserver(
      (entries) => {
        let anyVisible = false;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
            anyVisible = true;
          }
        }
        // no group in the spy band (scrolled back above the section) -> "all"
        if (!anyVisible && entries.length > 0) {
          const section = document.getElementById("facilities");
          const r = section?.getBoundingClientRect();
          if (!r || r.top > window.innerHeight * 0.35) setActive("all");
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label={t("facilitiesPage.chipsLabel")}
      className="flex flex-wrap gap-3"
    >
      {GROUPS.map((g) => {
        const isActive = active === g.anchor;
        return (
          <a
            key={g.key}
            href={`#${g.anchor}`}
            aria-current={isActive ? "true" : undefined}
            className={`inline-flex min-h-11 items-center rounded-full border px-5 font-semibold transition-colors ${
              isActive
                ? "border-brand bg-brand text-white"
                : "border-line bg-white text-brand hover:border-brand hover:bg-surface"
            }`}
          >
            {t(`chips.${g.key}`)}
          </a>
        );
      })}
    </nav>
  );
}
