"use client";

interface DoodleBackgroundProps {
  className?: string;
}

const DOODLES = [
  { type: "star", x: "8%", y: "12%", rotate: 15, size: 20 },
  { type: "cross", x: "88%", y: "8%", rotate: -10, size: 16 },
  { type: "arrow", x: "92%", y: "45%", rotate: 30, size: 24 },
  { type: "paw", x: "5%", y: "55%", rotate: -20, size: 22 },
  { type: "pencil", x: "85%", y: "78%", rotate: 45, size: 28 },
  { type: "star", x: "15%", y: "85%", rotate: -5, size: 14 },
  { type: "cross", x: "75%", y: "22%", rotate: 20, size: 12 },
  { type: "paw", x: "78%", y: "62%", rotate: 10, size: 18 },
  { type: "arrow", x: "12%", y: "35%", rotate: -30, size: 20 },
];

function DoodleSvg({ type, size }: { type: string; size: number }) {
  const opacity = 0.12;

  switch (type) {
    case "star":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M12 2 L14 9 L21 9 L15.5 13.5 L17.5 21 L12 16.5 L6.5 21 L8.5 13.5 L3 9 L10 9 Z"
            stroke="#222"
            strokeWidth="1.5"
            fill="none"
            opacity={opacity}
          />
        </svg>
      );
    case "cross":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <line x1="4" y1="4" x2="20" y2="20" stroke="#222" strokeWidth="1.5" opacity={opacity} />
          <line x1="20" y1="4" x2="4" y2="20" stroke="#222" strokeWidth="1.5" opacity={opacity} />
        </svg>
      );
    case "arrow":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M4 12 L18 12 M14 8 L18 12 L14 16"
            stroke="#222"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity={opacity}
          />
        </svg>
      );
    case "paw":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="16" rx="5" ry="4" stroke="#222" strokeWidth="1.5" opacity={opacity} />
          <circle cx="8" cy="10" r="2.5" stroke="#222" strokeWidth="1.5" opacity={opacity} />
          <circle cx="12" cy="8" r="2.5" stroke="#222" strokeWidth="1.5" opacity={opacity} />
          <circle cx="16" cy="10" r="2.5" stroke="#222" strokeWidth="1.5" opacity={opacity} />
        </svg>
      );
    case "pencil":
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
          <path
            d="M3 21 L8 16 L18 6 L21 3 L18 6 L8 16 L3 21 Z"
            stroke="#222"
            strokeWidth="1.5"
            strokeLinejoin="round"
            opacity={opacity}
          />
          <line x1="8" y1="16" x2="11" y2="19" stroke="#FFD84D" strokeWidth="2" opacity={opacity * 2} />
        </svg>
      );
    default:
      return null;
  }
}

export default function DoodleBackground({ className = "" }: DoodleBackgroundProps) {
  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden paper-texture ${className}`}>
      {DOODLES.map((doodle, i) => (
        <div
          key={i}
          className="absolute"
          style={{
            left: doodle.x,
            top: doodle.y,
            transform: `rotate(${doodle.rotate}deg)`,
          }}
        >
          <DoodleSvg type={doodle.type} size={doodle.size} />
        </div>
      ))}
    </div>
  );
}
