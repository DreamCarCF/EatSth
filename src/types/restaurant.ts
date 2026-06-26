export type MealType = "breakfast" | "lunch" | "dinner";

export type Restaurant = {
  id: string;
  name: string;
  mealTypes: MealType[];
  cuisine: string[];
  area: string;
  address?: string;
  priceRange?: string;
  tags: string[];
  reason: string;
  source: "seed" | "amap" | "tencent" | "manual";
  lat?: number;
  lng?: number;
  amapPoiId?: string;
  lastVerifiedAt?: string;
};

export type MoodType =
  | "random"
  | "light"
  | "heavy"
  | "cheap"
  | "fancy"
  | "warm"
  | "vibe";

export const MOOD_OPTIONS: { value: MoodType; label: string; emoji: string }[] = [
  { value: "random", label: "随便", emoji: "🎲" },
  { value: "light", label: "想吃清淡", emoji: "🥗" },
  { value: "heavy", label: "想吃重口", emoji: "🌶️" },
  { value: "cheap", label: "想吃便宜", emoji: "💰" },
  { value: "fancy", label: "想吃贵一点", emoji: "✨" },
  { value: "warm", label: "想吃热乎的", emoji: "🍲" },
  { value: "vibe", label: "想吃有氛围的", emoji: "🕯️" },
];

export const AREA_OPTIONS = [
  "不限",
  "科技园",
  "后海",
  "海岸城",
  "深圳湾",
  "蛇口",
  "南油",
  "西丽",
  "前海",
  "南头",
  "粤海",
  "桃园",
] as const;

export type AreaOption = (typeof AREA_OPTIONS)[number];

export const MOOD_TAG_MAP: Record<Exclude<MoodType, "random">, string[]> = {
  light: ["轻食", "粥", "粤菜", "日料"],
  heavy: ["湘菜", "川菜", "烧烤", "火锅"],
  cheap: ["粉面", "快餐", "简餐"],
  fancy: ["日料", "西餐", "融合菜", "商场餐饮"],
  warm: ["火锅", "粉面", "粥", "砂锅"],
  vibe: ["西餐", "酒馆", "餐吧", "咖啡"],
};

export const MEAL_LABELS: Record<MealType, string> = {
  breakfast: "早餐",
  lunch: "午餐",
  dinner: "晚餐",
};

export const FATE_MESSAGES = [
  "The cat has decided.",
  "Your stomach sent a signal.",
  "This one feels right.",
  "Trust the hungry cat.",
  "No more overthinking.",
  "今天就吃这个吧",
  "命运之爪指向了这里",
];
