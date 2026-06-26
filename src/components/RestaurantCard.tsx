"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import HandDrawnButton from "./HandDrawnButton";
import type { MealType, Restaurant } from "@/types/restaurant";
import { MEAL_LABELS } from "@/types/restaurant";
import { sounds } from "@/lib/sound";
import { saveRestaurant, isRestaurantSaved } from "@/lib/storage";

interface RestaurantCardProps {
  restaurant: Restaurant;
  meal: MealType;
  fateMessage: string;
  onRepick: () => void;
  onBack: () => void;
}

export default function RestaurantCard({
  restaurant,
  meal,
  fateMessage,
  onRepick,
  onBack,
}: RestaurantCardProps) {
  const [saved, setSaved] = useState(() => isRestaurantSaved(restaurant.id));
  const [showHighlight, setShowHighlight] = useState(false);

  const handleSave = () => {
    if (!saved) {
      saveRestaurant(restaurant);
      setSaved(true);
      setShowHighlight(true);
      sounds.chime();
      setTimeout(() => setShowHighlight(false), 1200);
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={restaurant.id}
        className="relative w-full max-w-sm mx-auto"
        initial={{ rotateY: 90, opacity: 0, scale: 0.8 }}
        animate={{ rotateY: 0, opacity: 1, scale: 1 }}
        exit={{ rotateX: 60, opacity: 0, y: -100, scale: 0.6 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        style={{ perspective: 800 }}
      >
        {/* Highlight swipe effect */}
        <AnimatePresence>
          {showHighlight && (
            <motion.div
              className="absolute inset-0 z-10 pointer-events-none"
              initial={{ x: "-100%" }}
              animate={{ x: "100%" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            >
              <div className="w-full h-full bg-highlight/40 skew-x-12" />
            </motion.div>
          )}
        </AnimatePresence>

        <div
          className="
            hand-border-alt border-2 border-ink bg-paper
            hand-shadow p-5 sm:p-6
          "
          style={{ transform: "rotate(0.5deg)" }}
        >
          {/* Fate message */}
          <motion.p
            className="text-sm text-ink/60 italic mb-3 text-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            ✨ {fateMessage}
          </motion.p>

          {/* Name */}
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4 highlight-marker inline-block w-full">
            {restaurant.name}
          </h2>

          {/* Meta */}
          <div className="space-y-2 text-base">
            <div className="flex items-center gap-2">
              <span className="text-ink/50">餐段</span>
              <span className="hand-border border border-ink/30 px-2 py-0.5 text-sm bg-highlight/20">
                {MEAL_LABELS[meal]}
              </span>
            </div>

            <div className="flex items-start gap-2">
              <span className="text-ink/50 shrink-0">菜系</span>
              <div className="flex flex-wrap gap-1.5">
                {restaurant.cuisine.map((c, i) => (
                  <span
                    key={c}
                    className="hand-border-alt border border-ink/30 px-2 py-0.5 text-sm"
                    style={{ transform: `rotate(${(i % 3) - 1}deg)` }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-ink/50">区域</span>
              <span>📍 {restaurant.area}</span>
            </div>

            {restaurant.priceRange && (
              <div className="flex items-center gap-2">
                <span className="text-ink/50">人均</span>
                <span>{restaurant.priceRange}</span>
              </div>
            )}

            <p className="text-ink/70 italic pt-2 border-t border-ink/10">
              &ldquo;{restaurant.reason}&rdquo;
            </p>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-2.5 mt-5">
            <HandDrawnButton variant="highlight" className="w-full" size="md">
              Let&apos;s go 🐾
            </HandDrawnButton>

            <HandDrawnButton
              variant="default"
              className="w-full"
              size="md"
              onClick={() => {
                sounds.flip();
                onRepick();
              }}
            >
              不想吃？再摇一次
            </HandDrawnButton>

            <div className="flex gap-2">
              <HandDrawnButton
                variant={saved ? "ghost" : "default"}
                className="flex-1"
                size="sm"
                onClick={handleSave}
                disabled={saved}
              >
                {saved ? "✓ Saved" : "Save this craving"}
              </HandDrawnButton>

              <HandDrawnButton
                variant="ghost"
                className="flex-1"
                size="sm"
                onClick={onBack}
              >
                Back
              </HandDrawnButton>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
