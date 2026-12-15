import { stops } from "./data";
export type Journey = { from: string; to: string };
export function readSavedTrips(): Journey[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem("bc-saved") || "[]");
    if (!Array.isArray(value)) return [];
    return value.filter(
      (s): s is Journey =>
        !!s &&
        typeof s === "object" &&
        stops.includes(s.from) &&
        stops.includes(s.to) &&
        stops.indexOf(s.from) < stops.indexOf(s.to),
    );
  } catch {
    return [];
  }
}
