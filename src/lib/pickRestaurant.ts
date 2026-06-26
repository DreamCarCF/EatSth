import type { MealType, MoodType, Restaurant } from "@/types/restaurant";
import { MOOD_TAG_MAP } from "@/types/restaurant";
import { getRejectCounts, getSavedRestaurants } from "./storage";

export interface PickOptions {
  meal: MealType;
  area?: string;
  mood?: MoodType;
  excludeIds?: string[];
  restaurants: Restaurant[];
}

function matchesMood(restaurant: Restaurant, mood: MoodType): boolean {
  if (mood === "random") return true;
  const moodTags = MOOD_TAG_MAP[mood];
  const allTags = [
    ...restaurant.tags,
    ...restaurant.cuisine,
    restaurant.area,
  ].map((t) => t.toLowerCase());

  return moodTags.some((tag) =>
    allTags.some((t) => t.includes(tag.toLowerCase()) || tag.toLowerCase().includes(t))
  );
}

function computeWeight(
  restaurant: Restaurant,
  savedIds: Set<string>,
  rejectCounts: Record<string, number>
): number {
  let weight = 1;

  if (savedIds.has(restaurant.id)) {
    weight *= 1.3;
  }

  const rejects = rejectCounts[restaurant.id] ?? 0;
  if (rejects > 0) {
    weight *= Math.max(0.1, 1 - rejects * 0.25);
  }

  // slight randomness for "fate"
  weight *= 0.8 + Math.random() * 0.4;

  return weight;
}

export function filterRestaurants(options: PickOptions): Restaurant[] {
  const { meal, area, mood = "random", excludeIds = [], restaurants } = options;

  return restaurants.filter((r) => {
    if (!r.mealTypes.includes(meal)) return false;
    if (area && area !== "不限" && r.area !== area) return false;
    if (!matchesMood(r, mood)) return false;
    if (excludeIds.includes(r.id)) return false;
    return true;
  });
}

export function pickRestaurant(options: PickOptions): Restaurant | null {
  const filtered = filterRestaurants(options);

  if (filtered.length === 0) {
    // relax area filter
    const relaxed = filterRestaurants({ ...options, area: undefined });
    if (relaxed.length === 0) return null;
    return weightedPick(relaxed);
  }

  return weightedPick(filtered);
}

function weightedPick(restaurants: Restaurant[]): Restaurant {
  const savedIds = new Set(getSavedRestaurants().map((r) => r.id));
  const rejectCounts = getRejectCounts();

  const weights = restaurants.map((r) =>
    computeWeight(r, savedIds, rejectCounts)
  );
  const totalWeight = weights.reduce((a, b) => a + b, 0);

  let random = Math.random() * totalWeight;
  for (let i = 0; i < restaurants.length; i++) {
    random -= weights[i];
    if (random <= 0) return restaurants[i];
  }

  return restaurants[restaurants.length - 1];
}
