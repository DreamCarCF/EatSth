"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { sounds } from "@/lib/sound";

interface TypewriterTextProps {
  texts: string[];
  speed?: number;
  pauseBetween?: number;
  onComplete?: () => void;
  className?: string;
}

export default function TypewriterText({
  texts,
  speed = 60,
  pauseBetween = 800,
  onComplete,
  className = "",
}: TypewriterTextProps) {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;

    const currentText = texts[textIndex];
    if (!currentText) {
      setDone(true);
      onComplete?.();
      return;
    }

    if (charIndex < currentText.length) {
      const timer = setTimeout(() => {
        setDisplayed(currentText.slice(0, charIndex + 1));
        if (charIndex % 3 === 0) sounds.type();
        setCharIndex((c) => c + 1);
      }, speed);
      return () => clearTimeout(timer);
    }

    if (textIndex < texts.length - 1) {
      const timer = setTimeout(() => {
        setTextIndex((i) => i + 1);
        setCharIndex(0);
        setDisplayed("");
      }, pauseBetween);
      return () => clearTimeout(timer);
    }

    setDone(true);
    onComplete?.();
  }, [charIndex, textIndex, texts, speed, pauseBetween, done, onComplete]);

  return (
    <motion.p
      className={`text-lg sm:text-xl leading-relaxed ${className}`}
      key={textIndex}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {displayed}
      {!done && (
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="inline-block w-0.5 h-5 bg-ink ml-0.5 align-middle"
        />
      )}
    </motion.p>
  );
}
