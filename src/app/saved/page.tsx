"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import HandDrawnButton from "@/components/HandDrawnButton";
import { getSavedRestaurants, removeSavedRestaurant } from "@/lib/storage";
import type { Restaurant } from "@/types/restaurant";
import { MEAL_LABELS } from "@/types/restaurant";

export default function SavedPage() {
  const [saved, setSaved] = useState<Restaurant[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setSaved(getSavedRestaurants());
    setMounted(true);
  }, []);

  const handleRemove = (id: string) => {
    removeSavedRestaurant(id);
    setSaved(getSavedRestaurants());
  };

  if (!mounted) {
    return (
      <div className="flex items-center justify-center min-h-dvh">
        <p className="text-ink/50">loading...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center min-h-dvh px-4 py-8 sm:px-6">
      <motion.div
        className="text-center mb-8"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl sm:text-3xl font-bold">
          <span className="highlight-marker">Saved Cravings</span>
        </h1>
        <p className="text-ink/50 mt-1">我的收藏 ♡</p>
      </motion.div>

      {saved.length === 0 ? (
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="text-6xl mb-4">🐱</p>
          <p className="text-ink/50 text-lg">还没有收藏呢</p>
          <p className="text-ink/30 text-sm mt-1">去摇一家喜欢的吧~</p>
          <Link href="/" className="inline-block mt-6">
            <HandDrawnButton variant="highlight">回去吃饭</HandDrawnButton>
          </Link>
        </motion.div>
      ) : (
        <div className="w-full max-w-sm space-y-4">
          <AnimatePresence>
            {saved.map((r, i) => (
              <motion.div
                key={r.id}
                className="
                  hand-border-alt border-2 border-ink bg-paper
                  hand-shadow p-4
                "
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, scale: 0.9 }}
                transition={{ delay: i * 0.05 }}
                style={{ transform: `rotate(${(i % 3) - 1}deg)` }}
              >
                <h3 className="text-xl font-bold">{r.name}</h3>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {r.mealTypes.map((m) => (
                    <span
                      key={m}
                      className="text-xs hand-border border border-ink/30 px-2 py-0.5 bg-highlight/20"
                    >
                      {MEAL_LABELS[m]}
                    </span>
                  ))}
                  {r.cuisine.map((c) => (
                    <span
                      key={c}
                      className="text-xs hand-border-alt border border-ink/30 px-2 py-0.5"
                    >
                      {c}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-ink/50 mt-2">📍 {r.area}</p>
                {r.priceRange && (
                  <p className="text-sm text-ink/50">{r.priceRange}</p>
                )}
                <p className="text-sm text-ink/60 italic mt-2">
                  &ldquo;{r.reason}&rdquo;
                </p>
                <div className="mt-3">
                  <HandDrawnButton
                    variant="ghost"
                    size="sm"
                    onClick={() => handleRemove(r.id)}
                  >
                    移除 ✕
                  </HandDrawnButton>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <Link href="/" className="mt-8">
        <HandDrawnButton variant="default" size="sm">
          ← Back home
        </HandDrawnButton>
      </Link>
    </div>
  );
}
