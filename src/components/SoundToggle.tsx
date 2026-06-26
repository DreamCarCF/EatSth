"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getSoundEnabled, setSoundEnabled } from "@/lib/storage";

export default function SoundToggle() {
  const [enabled, setEnabled] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setEnabled(getSoundEnabled());
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = !enabled;
    setEnabled(next);
    setSoundEnabled(next);
  };

  if (!mounted) return <div className="w-10 h-10" />;

  return (
    <motion.button
      type="button"
      onClick={toggle}
      className="
        fixed top-4 right-4 z-50
        w-10 h-10 hand-border
        border-2 border-ink/40 bg-paper/80
        backdrop-blur-sm hand-shadow
        flex items-center justify-center
        text-lg cursor-pointer
      "
      whileHover={{ rotate: [0, -5, 5, 0] }}
      whileTap={{ scale: 0.9 }}
      title={enabled ? "关闭音效" : "开启音效"}
      aria-label={enabled ? "关闭音效" : "开启音效"}
    >
      {enabled ? "🔊" : "🔇"}
    </motion.button>
  );
}
