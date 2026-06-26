"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import HandDrawnButton from "./HandDrawnButton";
import type { MealType } from "@/types/restaurant";

const MEALS: { type: MealType; label: string; emoji: string }[] = [
  { type: "breakfast", label: "Breakfast", emoji: "🌅" },
  { type: "lunch", label: "Lunch", emoji: "☀️" },
  { type: "dinner", label: "Dinner", emoji: "🌙" },
];

interface MealSelectorProps {
  visible: boolean;
}

export default function MealSelector({ visible }: MealSelectorProps) {
  const router = useRouter();

  if (!visible) return null;

  return (
    <motion.div
      className="flex flex-col gap-3 w-full max-w-xs mx-auto mt-6"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {MEALS.map((meal, i) => (
        <motion.div
          key={meal.type}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.15 }}
        >
          <HandDrawnButton
            variant="highlight"
            size="lg"
            className="w-full"
            onClick={() => router.push(`/pick?meal=${meal.type}`)}
          >
            <span className="flex items-center justify-center gap-2">
              <span>{meal.emoji}</span>
              <span>{meal.label}</span>
            </span>
          </HandDrawnButton>
        </motion.div>
      ))}
    </motion.div>
  );
}
