import type { Restaurant } from "@/types/restaurant";

const SAVED_KEY = "hungry-cat-saved";
const SOUND_KEY = "hungry-cat-sound";
const REJECT_COUNT_KEY = "hungry-cat-reject-count";

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

export function getSavedRestaurants(): Restaurant[] {
  if (!isBrowser()) return [];
  try {
    const raw = localStorage.getItem(SAVED_KEY);
    return raw ? (JSON.parse(raw) as Restaurant[]) : [];
  } catch {
    return [];
  }
}

export function saveRestaurant(restaurant: Restaurant): void {
  if (!isBrowser()) return;
  const saved = getSavedRestaurants();
  if (saved.some((r) => r.id === restaurant.id)) return;
  localStorage.setItem(SAVED_KEY, JSON.stringify([...saved, restaurant]));
}

export function removeSavedRestaurant(id: string): void {
  if (!isBrowser()) return;
  const saved = getSavedRestaurants().filter((r) => r.id !== id);
  localStorage.setItem(SAVED_KEY, JSON.stringify(saved));
}

export function isRestaurantSaved(id: string): boolean {
  return getSavedRestaurants().some((r) => r.id === id);
}

export function getSoundEnabled(): boolean {
  if (!isBrowser()) return true;
  const raw = localStorage.getItem(SOUND_KEY);
  return raw === null ? true : raw === "true";
}

export function setSoundEnabled(enabled: boolean): void {
  if (!isBrowser()) return;
  localStorage.setItem(SOUND_KEY, String(enabled));
}

export function getRejectCounts(): Record<string, number> {
  if (!isBrowser()) return {};
  try {
    const raw = localStorage.getItem(REJECT_COUNT_KEY);
    return raw ? (JSON.parse(raw) as Record<string, number>) : {};
  } catch {
    return {};
  }
}

export function incrementRejectCount(id: string): void {
  if (!isBrowser()) return;
  const counts = getRejectCounts();
  counts[id] = (counts[id] ?? 0) + 1;
  localStorage.setItem(REJECT_COUNT_KEY, JSON.stringify(counts));
}
