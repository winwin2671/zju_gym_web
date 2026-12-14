"use client";

import { useEffect, useRef, type ReactNode, type CSSProperties } from "react";

interface RevealProps {
  as?: "div" | "li" | "section" | "article";
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * IntersectionObserver reveal (design-plan §6): fade + 12px rise, 250ms,
 * once. Content is visible whenever JS has not flagged <html> (see
 * globals.css) or reduced motion is set.
 *
 * Observer rules (learned the hard way): threshold must be a small
 * fraction — a 0.2 threshold on a multi-screen element can require more
 * visible height than a phone viewport can ever show, stranding content
 * at opacity 0. 0.05 with no negative rootMargin triggers as soon as a
 * meaningful sliver enters, on every device.
 */
export default function Reveal({
  as: Tag = "div",
  children,
  delay = 0,
  className,
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) {
      el.classList.add("is-revealed");
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style: CSSProperties | undefined = delay
    ? { transitionDelay: `${delay}ms` }
    : undefined;

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={`reveal ${className ?? ""}`}
      style={style}
    >
      {children}
    </Tag>
  );
}
