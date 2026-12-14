"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";
import { X, ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { acquireScrollLock, releaseScrollLock } from "@/lib/scrollLock";
import QRPanel from "./QRPanel";

/**
 * "Book on WeChat" behavior (spec §6.3):
 * pointer:fine → QR modal (with an onward path — never a dead end);
 * pointer:coarse → How to Book page (a phone cannot scan its own screen).
 */
export default function BookLink({
  variant = "button",
  className,
}: {
  variant?: "button" | "link";
  className?: string;
}) {
  const t = useTranslations("header");
  const tModal = useTranslations("modal");
  const [open, setOpen] = useState(false);
  const [coarse, setCoarse] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    const apply = () => setCoarse(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    acquireScrollLock();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const els = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        );
        if (els.length === 0) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      releaseScrollLock();
      // restore focus to the trigger so keyboard users keep their place
      triggerRef.current?.focus?.();
    };
  }, [open]);

  const openModal = useCallback((e: React.MouseEvent) => {
    triggerRef.current = e.currentTarget as HTMLElement;
    setOpen(true);
  }, []);

  const base =
    variant === "button"
      ? "inline-flex min-h-11 items-center justify-center gap-2 rounded-ctl bg-brand px-6 py-2.5 font-semibold text-white transition-colors hover:bg-brand-hover"
      : "inline-flex min-h-11 items-center gap-1 font-semibold text-brand hover:text-brand-hover";
  const label = variant === "button" ? t("bookButton") : t("bookShort");

  if (coarse) {
    return (
      <Link href="/booking" className={`${base} ${className ?? ""}`}>
        {label}
      </Link>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={openModal}
        className={`${base} ${className ?? ""}`}
        aria-haspopup="dialog"
      >
        {label}
      </button>

      {open &&
        createPortal(
          <div
            className="modal-overlay fixed inset-0 z-[60] flex items-center justify-center bg-ink/60 p-4"
            onClick={() => setOpen(false)}
          >
            <div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={tModal("scanLine")}
              className="modal-card flex w-full max-w-sm flex-col items-center gap-4 rounded-card bg-white p-6 shadow-xl"
              onClick={(e) => e.stopPropagation()}
            >
              <QRPanel size={220} />
              <p className="text-center font-semibold text-ink">{tModal("scanLine")}</p>
              <p className="text-center text-sm text-soft">{tModal("scanLineZh")}</p>
              {/* Onward path — never a dead end */}
              <p className="text-center text-sm text-soft">
                {tModal.rich("searchHint", {
                  zh: (chunks) => (
                  <span lang="zh" className="whitespace-nowrap">
                    {chunks}
                  </span>
                ),
                })}
              </p>
              {/* First booking touchpoint must not assume WeChat (F1) */}
              <p className="text-balance border-t border-line pt-3 text-center text-sm text-soft">
                {tModal("newToWeChat")}
              </p>
              <Link
                href="/booking"
                className="inline-flex min-h-11 items-center gap-1.5 rounded-ctl border-[1.5px] border-brand px-5 font-semibold text-brand transition-colors hover:bg-surface"
                onClick={() => setOpen(false)}
              >
                {tModal("guideLink")}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-11 items-center gap-2 rounded-ctl px-4 font-medium text-soft hover:text-brand"
              >
                <X className="size-4" aria-hidden />
                {tModal("close")}
              </button>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
