import type { MealType, Restaurant } from "@/types/restaurant";

export const mealKeywords: Record<MealType, string[]> = {
  breakfast: ["早餐", "肠粉", "粥", "包子", "豆浆", "茶餐厅", "咖啡", "面包"],
  lunch: ["午餐", "粤菜", "湘菜", "川菜", "日料", "韩餐", "简餐", "粉面", "轻食"],
  dinner: ["晚餐", "火锅", "烧烤", "潮汕牛肉", "粤菜", "西餐", "日料", "宵夜"],
};

/** 深圳南山区中心坐标 */
export const DEFAULT_LOCATION = {
  lat: 22.5333,
  lng: 113.9304,
};

interface AmapPoi {
  id: string;
  name: string;
  type: string;
  typecode: string;
  address: string;
  location: string;
  tel?: string;
  business_area?: string;
  cost?: string;
}

interface AmapResponse {
  status: string;
  count: string;
  pois?: AmapPoi[];
  info?: string;
}

function parseLocation(location: string): { lat: number; lng: number } | null {
  const [lng, lat] = location.split(",").map(Number);
  if (isNaN(lat) || isNaN(lng)) return null;
  return { lat, lng };
}

function inferCuisine(name: string, type: string): string[] {
  const text = `${name} ${type}`;
  const cuisines: string[] = [];
  const map: [string, string][] = [
    ["火锅", "火锅"],
    ["烧烤", "烧烤"],
    ["日料", "日料"],
    ["寿司", "日料"],
    ["拉面", "日料"],
    ["韩", "韩餐"],
    ["湘", "湘菜"],
    ["川", "川菜"],
    ["粤", "粤菜"],
    ["茶餐厅", "茶餐厅"],
    ["咖啡", "咖啡"],
    ["面包", "面包店"],
    ["轻食", "轻食"],
    ["西餐", "西餐"],
    ["粥", "粥"],
    ["肠粉", "肠粉"],
    ["粉面", "粉面"],
    ["面", "粉面"],
    ["快餐", "快餐"],
    ["简餐", "简餐"],
  ];
  for (const [keyword, cuisine] of map) {
    if (text.includes(keyword) && !cuisines.includes(cuisine)) {
      cuisines.push(cuisine);
    }
  }
  return cuisines.length > 0 ? cuisines : ["餐饮"];
}

function inferTags(cuisines: string[]): string[] {
  return [...cuisines];
}

function generateReason(name: string, area: string): string {
  const reasons = [
    `${name}，${area}附近的人气之选`,
    `高德推荐 · ${area}的好味道`,
    `附近吃货都在去的 ${name}`,
    `${area}藏着的宝藏餐厅`,
  ];
  return reasons[Math.floor(Math.random() * reasons.length)];
}

function poiToRestaurant(poi: AmapPoi, meal: MealType): Restaurant {
  const loc = parseLocation(poi.location);
  const cuisines = inferCuisine(poi.name, poi.type);
  const area = poi.business_area || "南山区";

  return {
    id: `amap-${poi.id}`,
    name: poi.name,
    mealTypes: [meal],
    cuisine: cuisines,
    area,
    address: poi.address,
    priceRange: poi.cost ? `¥${poi.cost}` : undefined,
    tags: inferTags(cuisines),
    reason: generateReason(poi.name, area),
    source: "amap",
    lat: loc?.lat,
    lng: loc?.lng,
    amapPoiId: poi.id,
    lastVerifiedAt: new Date().toISOString(),
  };
}

export async function fetchAmapRestaurants(params: {
  meal: MealType;
  lat: number;
  lng: number;
  radius?: number;
  area?: string;
  key: string;
}): Promise<Restaurant[]> {
  const { meal, lat, lng, radius = 3000, area, key } = params;
  const keywords = mealKeywords[meal];
  const keyword = keywords[Math.floor(Math.random() * keywords.length)];

  const searchParams = new URLSearchParams({
    key,
    keywords: area ? `${keyword} ${area}` : keyword,
    types: "050000",
    location: `${lng},${lat}`,
    radius: String(radius),
    city: "深圳",
    citylimit: "true",
    offset: "20",
    page: "1",
    extensions: "all",
  });

  const url = `https://restapi.amap.com/v3/place/around?${searchParams}`;

  const res = await fetch(url, { next: { revalidate: 3600 } });
  if (!res.ok) throw new Error(`Amap API error: ${res.status}`);

  const data = (await res.json()) as AmapResponse;
  if (data.status !== "1" || !data.pois?.length) {
    throw new Error(data.info || "No POIs found");
  }

  return data.pois.map((poi) => poiToRestaurant(poi, meal));
}
