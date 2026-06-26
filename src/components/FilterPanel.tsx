"use client";

import type { AreaOption, MoodType } from "@/types/restaurant";
import { AREA_OPTIONS, MOOD_OPTIONS } from "@/types/restaurant";

interface FilterPanelProps {
  area: AreaOption;
  mood: MoodType;
  onAreaChange: (area: AreaOption) => void;
  onMoodChange: (mood: MoodType) => void;
}

export default function FilterPanel({
  area,
  mood,
  onAreaChange,
  onMoodChange,
}: FilterPanelProps) {
  return (
    <div className="w-full max-w-sm mx-auto space-y-4 mb-6">
      <div>
        <p className="text-sm text-ink/50 mb-2">📍 区域</p>
        <div className="flex flex-wrap gap-2">
          {AREA_OPTIONS.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => onAreaChange(a)}
              className={`
                hand-border px-3 py-1.5 text-sm border-2 cursor-pointer
                transition-colors duration-150
                ${
                  area === a
                    ? "bg-highlight border-ink"
                    : "bg-paper border-ink/30 hover:border-ink/60"
                }
              `}
              style={{ transform: `rotate(${a.length % 3 - 1}deg)` }}
            >
              {a}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="text-sm text-ink/50 mb-2">🎭 心情</p>
        <div className="flex flex-wrap gap-2">
          {MOOD_OPTIONS.map((m) => (
            <button
              key={m.value}
              type="button"
              onClick={() => onMoodChange(m.value)}
              className={`
                hand-border-alt px-3 py-1.5 text-sm border-2 cursor-pointer
                transition-colors duration-150
                ${
                  mood === m.value
                    ? "bg-highlight border-ink"
                    : "bg-paper border-ink/30 hover:border-ink/60"
                }
              `}
            >
              {m.emoji} {m.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
