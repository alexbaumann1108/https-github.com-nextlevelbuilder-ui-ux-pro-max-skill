import { experiences } from "@/content/fishery";

/**
 * Seasonal fisheries (beach snook, tarpon) can only be booked in season.
 * Returns a message when the date is outside the fishery's bookable window.
 */
export function outOfSeason(experience: string, iso: string): string | null {
  const s = experiences.find((e) => e.slug === experience)?.season?.bookable;
  if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return null;
  const md = iso.slice(5);
  if (md >= s.start && md <= s.end) return null;
  const name = experiences.find((e) => e.slug === experience)!.name;
  return experience === "tarpon"
    ? `${name} trips run from late March through August. Choose a date in season, or another trip.`
    : `${name} trips run April through August. Choose a date in season, or another trip.`;
}

/** True when the fishery can be booked on this date (non-seasonal trips: always). */
export const inSeason = (experience: string, iso: string) => !outOfSeason(experience, iso);
