"use client";

import { useCallback, useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import HungryCat from "@/components/HungryCat";
import ThinkingLoader from "@/components/ThinkingLoader";
import RestaurantCard from "@/components/RestaurantCard";
import FilterPanel from "@/components/FilterPanel";
import { useAppStore } from "@/store/useAppStore";
import { pickRestaurant } from "@/lib/pickRestaurant";
import { sounds } from "@/lib/sound";
import { incrementRejectCount } from "@/lib/storage";
import type { MealType, Restaurant } from "@/types/restaurant";
import { FATE_MESSAGES } from "@/types/restaurant";

function PickPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const mealParam = searchParams.get("meal") as MealType | null;

  const {
    meal,
    area,
    mood,
    currentRestaurant,
    lastPickedId,
    restaurants,
    isLoading,
    setMeal,
    setArea,
    setMood,
    setCurrentRestaurant,
    setLastPickedId,
    setFateMessage,
    setRestaurants,
    setIsLoading,
    fateMessage,
  } = useAppStore();

  const [phase, setPhase] = useState<"thinking" | "result">("thinking");
  const [showFilters, setShowFilters] = useState(true);

  const fetchRestaurants = useCallback(async () => {
    if (!mealParam) return;

    const params = new URLSearchParams({ meal: mealParam });
    if (area !== "不限") params.set("area", area);

    let lat: number | undefined;
    let lng: number | undefined;

    try {
      const pos = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          timeout: 5000,
        });
      });
      lat = pos.coords.latitude;
      lng = pos.coords.longitude;
      params.set("lat", String(lat));
      params.set("lng", String(lng));
    } catch {
      // use default location on server
    }

    const res = await fetch(`/api/restaurants?${params}`);
    const data = (await res.json()) as { restaurants: Restaurant[] };
    setRestaurants(data.restaurants);
    return data.restaurants;
  }, [mealParam, area, setRestaurants]);

  const doPick = useCallback(
    async (excludeId?: string) => {
      if (!mealParam) return;

      setMeal(mealParam);
      setPhase("thinking");
      setShowFilters(false);
      setIsLoading(true);
      setCurrentRestaurant(null);

      let pool = restaurants;
      if (pool.length === 0) {
        pool = (await fetchRestaurants()) ?? [];
      }

      // Wait for thinking animation
      await new Promise((r) => setTimeout(r, 1500));

      const excludeIds = excludeId ? [excludeId] : lastPickedId ? [lastPickedId] : [];

      const picked = pickRestaurant({
        meal: mealParam,
        area: area !== "不限" ? area : undefined,
        mood,
        excludeIds,
        restaurants: pool,
      });

      if (picked) {
        sounds.pop();
        const msg = FATE_MESSAGES[Math.floor(Math.random() * FATE_MESSAGES.length)];
        setFateMessage(msg);
        setCurrentRestaurant(picked);
        setLastPickedId(picked.id);
        setPhase("result");
      }

      setIsLoading(false);
    },
    [
      mealParam,
      restaurants,
      area,
      mood,
      lastPickedId,
      fetchRestaurants,
      setMeal,
      setIsLoading,
      setCurrentRestaurant,
      setFateMessage,
      setLastPickedId,
    ]
  );

  useEffect(() => {
    if (!mealParam || !["breakfast", "lunch", "dinner"].includes(mealParam)) {
      router.replace("/");
      return;
    }
    setMeal(mealParam);
  }, [mealParam, router, setMeal]);

  const handleStartPick = () => {
    doPick();
  };

  const handleRepick = () => {
    if (currentRestaurant) {
      incrementRejectCount(currentRestaurant.id);
    }
    doPick(currentRestaurant?.id);
  };

  const handleBack = () => {
    router.push("/");
  };

  if (!mealParam) return null;

  return (
    <div className="flex flex-col items-center min-h-dvh px-4 py-8 sm:px-6">
      {/* Header */}
      <motion.div
        className="text-center mb-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <p className="text-ink/40 text-sm">
          {meal === "breakfast" && "🌅 Breakfast"}
          {meal === "lunch" && "☀️ Lunch"}
          {meal === "dinner" && "🌙 Dinner"}
        </p>
      </motion.div>

      {/* Filters (before first pick) */}
      {showFilters && phase === "thinking" && !isLoading && !currentRestaurant && (
        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <HungryCat variant="thinking" className="mx-auto" />
          <p className="text-center text-ink/60 mt-2 mb-4 italic">
            先告诉小猫你的偏好~
          </p>
          <FilterPanel
            area={area}
            mood={mood}
            onAreaChange={setArea}
            onMoodChange={setMood}
          />
          <motion.button
            type="button"
            onClick={handleStartPick}
            className="
              block mx-auto mt-4 px-8 py-3
              hand-border bg-highlight border-2 border-ink
              hand-shadow text-lg cursor-pointer
            "
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
          >
            帮我决定! 🐱
          </motion.button>
        </motion.div>
      )}

      {/* Thinking */}
      <AnimatePresence>
        {phase === "thinking" && isLoading && (
          <motion.div
            className="flex flex-col items-center gap-6 mt-8"
            exit={{ opacity: 0, y: -20 }}
          >
            <HungryCat variant="thinking" />
            <ThinkingLoader />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Result */}
      <AnimatePresence>
        {phase === "result" && currentRestaurant && mealParam && (
          <motion.div
            className="w-full mt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <RestaurantCard
              restaurant={currentRestaurant}
              meal={mealParam}
              fateMessage={fateMessage}
              onRepick={handleRepick}
              onBack={handleBack}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function PickPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-dvh">
          <p className="text-ink/50">loading...</p>
        </div>
      }
    >
      <PickPageContent />
    </Suspense>
  );
}
