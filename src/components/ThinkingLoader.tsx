"use client";

import { motion } from "framer-motion";

interface ThinkingLoaderProps {
  className?: string;
}

export default function ThinkingLoader({ className = "" }: ThinkingLoaderProps) {
  return (
    <motion.div
      className={`flex flex-col items-center gap-3 ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <p className="text-lg sm:text-xl text-ink/80 italic">
        cat is thinking
        <span className="inline-flex ml-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="inline-block"
              animate={{ opacity: [0.2, 1, 0.2], y: [0, -4, 0] }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            >
              .
            </motion.span>
          ))}
        </span>
      </p>
    </motion.div>
  );
}
