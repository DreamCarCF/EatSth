"use client";

import { motion } from "framer-motion";

interface SpeechBubbleProps {
  children: React.ReactNode;
  className?: string;
}

export default function SpeechBubble({
  children,
  className = "",
}: SpeechBubbleProps) {
  return (
    <motion.div
      className={`relative ${className}`}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: 0.3,
      }}
    >
      <div
        className="
          hand-border-alt border-2 border-ink bg-paper px-5 py-3
          hand-shadow max-w-[280px] text-center
        "
        style={{ transform: "rotate(-1deg)" }}
      >
        {children}
      </div>
      {/* Tail of bubble */}
      <svg
        className="absolute -bottom-3 left-1/2 -translate-x-1/2"
        width="20"
        height="12"
        viewBox="0 0 20 12"
      >
        <path
          d="M 10 12 L 4 2 Q 10 6 16 2 Z"
          fill="#fffdf7"
          stroke="#222"
          strokeWidth="2"
        />
      </svg>
    </motion.div>
  );
}
