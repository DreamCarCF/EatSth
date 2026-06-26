"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { sounds } from "@/lib/sound";

interface HandDrawnButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: "default" | "highlight" | "ghost";
  className?: string;
  disabled?: boolean;
  size?: "sm" | "md" | "lg";
  tilt?: number;
}

export default function HandDrawnButton({
  children,
  onClick,
  variant = "default",
  className = "",
  disabled = false,
  size = "md",
  tilt,
}: HandDrawnButtonProps) {
  const rotation = useMemo(() => tilt ?? (Math.random() * 2 - 1), [tilt]);

  const sizeClasses = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const variantClasses = {
    default: "bg-paper border-2 border-ink hover:bg-highlight/30",
    highlight: "bg-highlight border-2 border-ink",
    ghost: "bg-transparent border-2 border-ink/40 hover:border-ink",
  };

  const handleClick = () => {
    if (disabled) return;
    sounds.tap();
    onClick?.();
  };

  return (
    <motion.button
      type="button"
      disabled={disabled}
      onClick={handleClick}
      className={`
        hand-border hand-shadow font-[family-name:var(--font-hand)]
        cursor-pointer select-none
        transition-colors duration-150
        disabled:opacity-40 disabled:cursor-not-allowed
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${className}
      `}
      whileHover={
        disabled
          ? {}
          : { rotate: [rotation - 1, rotation + 1, rotation - 0.5, rotation] }
      }
      whileTap={disabled ? {} : { scale: 0.95, y: 2 }}
      style={{ transform: `rotate(${rotation}deg)` }}
    >
      {children}
    </motion.button>
  );
}
