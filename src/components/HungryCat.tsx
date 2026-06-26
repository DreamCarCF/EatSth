"use client";

import { motion } from "framer-motion";

interface HungryCatProps {
  variant?: "hungry" | "thinking";
  className?: string;
}

export default function HungryCat({
  variant = "hungry",
  className = "",
}: HungryCatProps) {
  return (
    <motion.svg
      viewBox="0 0 200 220"
      className={`w-40 h-44 sm:w-48 sm:h-52 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      {/* Body */}
      <motion.ellipse
        cx="100"
        cy="140"
        rx="55"
        ry="50"
        fill="none"
        stroke="#222"
        strokeWidth="2.5"
        className="breathe"
        style={{ transformOrigin: "100px 140px" }}
      />

      {/* Belly */}
      <motion.ellipse
        cx="100"
        cy="148"
        rx="30"
        ry="25"
        fill="#FFD84D"
        fillOpacity="0.3"
        stroke="#222"
        strokeWidth="1.5"
        className="belly-bounce"
        style={{ transformOrigin: "100px 148px" }}
      />

      {/* Head */}
      <circle cx="100" cy="75" r="40" fill="none" stroke="#222" strokeWidth="2.5" />

      {/* Ears */}
      <path
        d="M 68 50 L 58 25 L 82 42"
        fill="none"
        stroke="#222"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M 132 50 L 142 25 L 118 42"
        fill="none"
        stroke="#222"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Eyes */}
      {variant === "thinking" ? (
        <>
          <motion.path
            d="M 82 70 Q 88 65 94 70"
            fill="none"
            stroke="#222"
            strokeWidth="2.5"
            strokeLinecap="round"
            animate={{ d: ["M 82 70 Q 88 65 94 70", "M 82 72 Q 88 67 94 72", "M 82 70 Q 88 65 94 70"] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
          <motion.path
            d="M 106 70 Q 112 65 118 70"
            fill="none"
            stroke="#222"
            strokeWidth="2.5"
            strokeLinecap="round"
            animate={{ d: ["M 106 70 Q 112 65 118 70", "M 106 72 Q 112 67 118 72", "M 106 70 Q 112 65 118 70"] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </>
      ) : (
        <>
          <ellipse cx="85" cy="72" rx="5" ry="6" fill="#222" />
          <ellipse cx="115" cy="72" rx="5" ry="6" fill="#222" />
        </>
      )}

      {/* Nose */}
      <path d="M 97 82 L 100 86 L 103 82" fill="none" stroke="#222" strokeWidth="2" strokeLinejoin="round" />

      {/* Mouth */}
      {variant === "hungry" ? (
        <path d="M 92 92 Q 100 98 108 92" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" />
      ) : (
        <path d="M 94 93 Q 100 90 106 93" fill="none" stroke="#222" strokeWidth="2" strokeLinecap="round" />
      )}

      {/* Whiskers */}
      <line x1="55" y1="78" x2="75" y2="80" stroke="#222" strokeWidth="1.5" />
      <line x1="55" y1="85" x2="75" y2="85" stroke="#222" strokeWidth="1.5" />
      <line x1="125" y1="80" x2="145" y2="78" stroke="#222" strokeWidth="1.5" />
      <line x1="125" y1="85" x2="145" y2="85" stroke="#222" strokeWidth="1.5" />

      {/* Paw on belly (hungry) */}
      {variant === "hungry" && (
        <motion.g
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ellipse cx="75" cy="135" rx="12" ry="10" fill="none" stroke="#222" strokeWidth="2" />
          <line x1="70" y1="130" x2="68" y2="125" stroke="#222" strokeWidth="1.5" />
          <line x1="75" y1="128" x2="75" y2="123" stroke="#222" strokeWidth="1.5" />
          <line x1="80" y1="130" x2="82" y2="125" stroke="#222" strokeWidth="1.5" />
        </motion.g>
      )}

      {/* Thinking paw (chin) */}
      {variant === "thinking" && (
        <motion.g
          animate={{ rotate: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ transformOrigin: "130px 100px" }}
        >
          <ellipse cx="130" cy="100" rx="10" ry="8" fill="none" stroke="#222" strokeWidth="2" />
        </motion.g>
      )}

      {/* Tail */}
      <motion.path
        d="M 150 155 Q 175 140 170 120"
        fill="none"
        stroke="#222"
        strokeWidth="2.5"
        strokeLinecap="round"
        animate={{ d: ["M 150 155 Q 175 140 170 120", "M 150 155 Q 180 145 175 125", "M 150 155 Q 175 140 170 120"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Legs */}
      <line x1="75" y1="185" x2="70" y2="205" stroke="#222" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="125" y1="185" x2="130" y2="205" stroke="#222" strokeWidth="2.5" strokeLinecap="round" />
    </motion.svg>
  );
}
