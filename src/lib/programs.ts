export interface SampleProgram {
  id: string;
  /** Card + detail-page photo (real facility photography) */
  photo: string;
  /** Venue location, latin verbatim (e.g. "Gym A · 1F") */
  location: string;
  /** Schedule and instructor are SAMPLES — tagged in the UI (spec §3.4) */
  schedule: string;
  instructor: string;
}

export const samplePrograms: SampleProgram[] = [
  { id: "strength", photo: "/images/facilities/fitness-center-gym-a-1f.jpg", location: "Gym A · 1F", schedule: "Tue & Thu 18:00–19:00", instructor: "Coach Wang" },
  { id: "swim", photo: "/images/facilities/swimming-pool-gym-a-1f.jpg", location: "Gym A · 1F", schedule: "Sat & Sun 14:00–15:00", instructor: "Coach Chen" },
  { id: "clinics", photo: "/images/facilities/badminton-gym-a-3f.jpg", location: "Gym A · 3F", schedule: "Sat 10:00–11:30", instructor: "Coach Li" },
  { id: "newcomer", photo: "/images/facilities/volleyball-gym-a-3f.jpg", location: "Gym A · 3F", schedule: "Wed 17:00–18:00", instructor: "Coach Zhang" },
  { id: "groupFitness", photo: "/images/facilities/basketball-gym-b-2f.jpg", location: "Gym B · 2F", schedule: "Mon 19:00–20:00", instructor: "Coach Liu" },
];

/** One session on the sample weekly timetable. Days are Monday-first (0 = Mon … 6 = Sun). */
export interface ClassSlot {
  programId: string;
  day: number;
  start: string; // "18:00"
  end: string; // "19:00"
}

/* Derived 1:1 from the approved sample schedules (spec §3.4) — no invented
   sessions; Friday stays honestly empty until management confirms real classes. */
export const timetable: ClassSlot[] = [
  { programId: "groupFitness", day: 0, start: "19:00", end: "20:00" },
  { programId: "strength", day: 1, start: "18:00", end: "19:00" },
  { programId: "newcomer", day: 2, start: "17:00", end: "18:00" },
  { programId: "strength", day: 3, start: "18:00", end: "19:00" },
  { programId: "clinics", day: 5, start: "10:00", end: "11:30" },
  { programId: "swim", day: 5, start: "14:00", end: "15:00" },
  { programId: "swim", day: 6, start: "14:00", end: "15:00" },
];

/** Minutes between two "HH:MM" strings. */
export function slotMinutes(start: string, end: string): number {
  const [sh, sm] = start.split(":").map(Number);
  const [eh, em] = end.split(":").map(Number);
  return eh * 60 + em - (sh * 60 + sm);
}

/** A program's sessions, time-ordered. */
export function programSlots(id: string): ClassSlot[] {
  return timetable
    .filter((s) => s.programId === id)
    .sort((a, b) => a.day - b.day || a.start.localeCompare(b.start));
}

/**
 * Localized "Tue & Thu 18:00–19:00" / "周二和周四 18:00–19:00" schedule
 * line, composed from the structured timetable so zh pages never show
 * English day tokens (N7). `days` is a Monday-first weekday-name array
 * (messages timetable.days).
 */
export function scheduleLabel(id: string, days: string[], joiner: string): string {
  const slots = programSlots(id);
  if (slots.length === 0) return "";
  const dayNames = [...new Set(slots.map((s) => days[s.day]))];
  const first = slots[0];
  return `${dayNames.join(joiner)} ${first.start}–${first.end}`;
}
