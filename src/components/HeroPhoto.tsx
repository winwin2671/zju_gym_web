"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

/** Rotation order: signature facilities, indoor → covered → outdoor. */
const PHOTOS = [
  { id: "pool", src: "/images/facilities/swimming-pool-gym-a-1f.jpg" },
  { id: "badmintonB", src: "/images/facilities/badminton-gym-b-3f.jpg" },
  { id: "fitness", src: "/images/facilities/fitness-center-gym-a-1f.jpg" },
  { id: "tennisSemi", src: "/images/facilities/tennis-semi-outdoor.jpg" },
  { id: "football", src: "/images/facilities/football-field.jpg" },
] as const;

const ROTATE_MS = 6000;

/**
 * Dynamic hero (user request Dec 13): crossfades through facility photos.
 * The pool leads (design-plan §4). No rotation under prefers-reduced-motion
 * or while the tab is hidden.
 */
export default function HeroPhoto() {
  const t = useTranslations("home");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % PHOTOS.length);
    }, ROTATE_MS);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0" aria-live="off">
      {PHOTOS.map((photo, i) => (
        <Image
          key={photo.id}
          src={photo.src}
          alt={t(`facilities.items.${photo.id}.name`)}
          fill
          priority={i === 0}
          sizes="100vw"
          className={`object-cover transition-opacity duration-700 ease-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
