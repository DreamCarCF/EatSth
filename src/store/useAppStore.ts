import { create } from "zustand";
import type { AreaOption, MealType, MoodType, Restaurant } from "@/types/restaurant";

interface AppState {
  meal: MealType | null;
  area: AreaOption;
  mood: MoodType;
  currentRestaurant: Restaurant | null;
  lastPickedId: string | null;
  rejectCount: number;
  fateMessage: string;
  restaurants: Restaurant[];
  isLoading: boolean;

  setMeal: (meal: MealType) => void;
  setArea: (area: AreaOption) => void;
  setMood: (mood: MoodType) => void;
  setCurrentRestaurant: (r: Restaurant | null) => void;
  setLastPickedId: (id: string | null) => void;
  incrementRejectCount: () => void;
  setFateMessage: (msg: string) => void;
  setRestaurants: (restaurants: Restaurant[]) => void;
  setIsLoading: (loading: boolean) => void;
  resetPick: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  meal: null,
  area: "不限",
  mood: "random",
  currentRestaurant: null,
  lastPickedId: null,
  rejectCount: 0,
  fateMessage: "",
  restaurants: [],
  isLoading: false,

  setMeal: (meal) => set({ meal }),
  setArea: (area) => set({ area }),
  setMood: (mood) => set({ mood }),
  setCurrentRestaurant: (currentRestaurant) => set({ currentRestaurant }),
  setLastPickedId: (lastPickedId) => set({ lastPickedId }),
  incrementRejectCount: () =>
    set((s) => ({ rejectCount: s.rejectCount + 1 })),
  setFateMessage: (fateMessage) => set({ fateMessage }),
  setRestaurants: (restaurants) => set({ restaurants }),
  setIsLoading: (isLoading) => set({ isLoading }),
  resetPick: () =>
    set({
      currentRestaurant: null,
      lastPickedId: null,
      rejectCount: 0,
      fateMessage: "",
      isLoading: false,
    }),
}));
