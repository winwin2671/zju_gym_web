export type FacilityGroup = "gym-a" | "gym-b" | "outdoor";

export interface Facility {
  id: string;
  group: FacilityGroup;
  /** i18n keys under facilities.items.<id> */
  photo: string;
  location: string; // e.g. "Gym A · 1F" — rendered verbatim (latin), outdoor = ""
  weekday: string; // "13:00–22:00" — rendered verbatim
  weekend: string;
  hoursTbc: boolean; // show "to be confirmed" dagger (spec §6.1)
  /** true = walk-in facility, no mini-program booking (card shows a note instead of a Book link) */
  noBooking?: boolean;
  /** true = open around the clock; card shows a single "Open 24 hours" line instead of the two hour rows */
  alwaysOpen?: boolean;
}

const STD_WK = "13:00–22:00";
const STD_WE = "09:00–22:00";

export const facilities: Facility[] = [
  { id: "pool", group: "gym-a", photo: "/images/facilities/swimming-pool-gym-a-1f.jpg", location: "Gym A · 1F", weekday: "17:30–21:00", weekend: "13:30–21:00", hoursTbc: false },
  { id: "fitness", group: "gym-a", photo: "/images/facilities/fitness-center-gym-a-1f.jpg", location: "Gym A · 1F", weekday: STD_WK, weekend: STD_WE, hoursTbc: false },
  { id: "squash", group: "gym-a", photo: "/images/facilities/squash-gym-a-1f.jpg", location: "Gym A · 1F", weekday: STD_WK, weekend: STD_WE, hoursTbc: false },
  { id: "volleyball", group: "gym-a", photo: "/images/facilities/volleyball-gym-a-3f.jpg", location: "Gym A · 2F", weekday: STD_WK, weekend: STD_WE, hoursTbc: false },
  { id: "pickleball", group: "gym-a", photo: "/images/facilities/pickleball-gym-a-3f.jpg", location: "Gym A · 2F", weekday: STD_WK, weekend: STD_WE, hoursTbc: false },
  { id: "badmintonA", group: "gym-a", photo: "/images/facilities/badminton-gym-a-3f.jpg", location: "Gym A · 3F", weekday: STD_WK, weekend: STD_WE, hoursTbc: false },
  { id: "tableTennis", group: "gym-b", photo: "/images/facilities/table-tennis-gym-b-1f.jpg", location: "Gym B · 1F", weekday: STD_WK, weekend: STD_WE, hoursTbc: false },
  { id: "basketballB", group: "gym-b", photo: "/images/facilities/basketball-gym-b-2f.jpg", location: "Gym B · 2F", weekday: STD_WK, weekend: STD_WE, hoursTbc: false, noBooking: true },
  { id: "badmintonB", group: "gym-b", photo: "/images/facilities/badminton-gym-b-3f.jpg", location: "Gym B · 3F", weekday: STD_WK, weekend: STD_WE, hoursTbc: false },
  { id: "tennisSemi", group: "outdoor", photo: "/images/facilities/tennis-semi-outdoor.jpg", location: "", weekday: STD_WK, weekend: STD_WE, hoursTbc: false },
  { id: "tennisEast", group: "outdoor", photo: "/images/facilities/tennis-east-outdoor.jpg", location: "", weekday: STD_WK, weekend: STD_WE, hoursTbc: false },
  { id: "tennisWest", group: "outdoor", photo: "/images/facilities/tennis-west-outdoor.jpg", location: "", weekday: STD_WK, weekend: STD_WE, hoursTbc: false },
  { id: "basketball", group: "outdoor", photo: "/images/facilities/basketball-outdoor.jpg", location: "", weekday: STD_WK, weekend: STD_WE, hoursTbc: false },
  { id: "football", group: "outdoor", photo: "/images/facilities/football-field.jpg", location: "", weekday: STD_WK, weekend: STD_WE, hoursTbc: false },
  { id: "track", group: "outdoor", photo: "/images/facilities/track-outdoor.jpg", location: "", weekday: "", weekend: "", hoursTbc: false, noBooking: true, alwaysOpen: true },
];

export const facilityGroups: { id: FacilityGroup; anchor: string }[] = [
  { id: "gym-a", anchor: "gym-a" },
  { id: "gym-b", anchor: "gym-b" },
  { id: "outdoor", anchor: "outdoor" },
];
