"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Menu, X } from "lucide-react";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { acquireScrollLock, releaseScrollLock } from "@/lib/scrollLock";
import BookLink from "./BookLink";

function LangSwitch({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  const t = useTranslations("nav");
  return (
    <nav
      aria-label={t("langSwitchLabel")}
      className={`flex shrink-0 items-center gap-2 ${compact ? "text-base" : "text-sm"}`}
    >
      {routing.locales.map((locale, i) => (
        <span key={locale} className="flex shrink-0 items-center gap-1">
          {i > 0 && <span aria-hidden className="text-soft">|</span>}
          <Link
            href={pathname}
            locale={locale}
            className="flex min-h-11 shrink-0 items-center px-3"
          >
            <span
              className={`whitespace-nowrap ${
                locale === "en"
                  ? "font-semibold text-brand"
                  : "font-semibold text-soft hover:text-brand"
              }`}
            >
              {locale === "en" ? "EN" : "中文"}
            </span>
          </Link>
        </span>
      ))}
    </nav>
  );
}

export default function Header() {
  const t = useTranslations("nav");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  // soft shadow once the page scrolls (design-plan §2.1)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Esc closes the mobile menu; lock body scroll while open
  useEffect(() => {
    if (!menuOpen) return;
    acquireScrollLock();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      releaseScrollLock();
    };
  }, [menuOpen]);

  const links = [
    { href: "/", label: t("home") },
    { href: "/booking", label: t("booking") },
    { href: "/register", label: t("register") },
    { href: "/timetable", label: t("timetable") },
  ] as const;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 border-b border-line bg-white transition-shadow ${
        scrolled ? "shadow-[0_4px_16px_rgba(0,63,136,0.10)]" : ""
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1200px] items-center justify-between gap-4 px-4 md:px-6">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 sm:gap-3"
          aria-label={t("homeAria")}
        >
          {/* ZJU emblem — official mark, used as-is */}
          <Image
            src="/images/brand/zju-emblem.png"
            alt=""
            width={44}
            height={44}
            className="h-11 w-11 shrink-0"
            priority
          />
          <span className="flex min-w-0 flex-col leading-tight">
            {/* EN may truncate under pressure; 中文 must never wrap
                char-per-line (reads as vertical spelling) */}
            <span className="truncate font-heading text-[15px] font-bold text-brand sm:text-[17px]">
              iZJU Gymnasium
            </span>
            <span className="whitespace-nowrap text-[12px] font-medium text-soft sm:text-[13px]">
              国际校区体育馆
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          <nav aria-label={t("primaryNavLabel")} className="flex items-center gap-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`flex min-h-11 items-center border-b-2 font-semibold transition-colors ${
                  isActive(l.href)
                    ? "border-brand text-brand"
                    : "border-transparent text-ink hover:text-brand"
                }`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
          <LangSwitch />
          <BookLink />
        </div>

        {/* shrink-0: the wordmark (which truncates by design) absorbs all
            pressure on narrow phones so EN | 中文 never stacks */}
        <div className="flex shrink-0 items-center gap-3 lg:hidden">
          <LangSwitch compact />
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t("closeMenu") : t("openMenu")}
            onClick={() => setMenuOpen((v) => !v)}
            className="flex size-11 shrink-0 items-center justify-center rounded-ctl text-brand hover:bg-surface"
          >
            {menuOpen ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label={t("primaryNavLabel")}
          className="border-t border-line bg-brand lg:hidden"
        >
          <div className="mx-auto flex max-w-[1200px] flex-col px-4 py-2 md:px-6">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-14 items-center border-b border-white/15 px-2 text-lg font-semibold text-white ${
                  isActive(l.href) ? "underline decoration-2 underline-offset-8" : ""
                }`}
              >
                {l.label}
              </Link>
            ))}
            <div className="flex min-h-14 items-center py-2">
              <BookLink className="w-full" />
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
