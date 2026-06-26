"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import HungryCat from "@/components/HungryCat";
import SpeechBubble from "@/components/SpeechBubble";
import TypewriterText from "@/components/TypewriterText";
import MealSelector from "@/components/MealSelector";

export default function HomePage() {
  const [showMeals, setShowMeals] = useState(false);

  return (
    <div className="flex flex-col items-center justify-center min-h-dvh px-6 py-12">
      {/* Title */}
      <motion.div
        className="text-center mb-6"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
          <span className="highlight-marker">Hungry Cat</span>
        </h1>
        <p className="text-ink/50 mt-1 text-lg">今天吃什么？</p>
      </motion.div>

      {/* Cat */}
      <HungryCat variant="hungry" />

      {/* Speech bubble */}
      <div className="mt-4 mb-2">
        <SpeechBubble>
          <TypewriterText
            texts={["So hungry...", "What should I eat?"]}
            speed={70}
            pauseBetween={1000}
            onComplete={() => setShowMeals(true)}
          />
        </SpeechBubble>
      </div>

      {/* Meal buttons */}
      <MealSelector visible={showMeals} />

      {/* Saved link */}
      <motion.div
        className="mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: showMeals ? 1 : 0 }}
        transition={{ delay: 1 }}
      >
        <Link
          href="/saved"
          className="text-ink/40 hover:text-ink/70 text-sm underline underline-offset-4 decoration-ink/20"
        >
          我的收藏 ♡
        </Link>
      </motion.div>
    </div>
  );
}
