import { NextRequest, NextResponse } from "next/server";
import { seedRestaurants } from "@/data/restaurants.seed";
import { fetchAmapRestaurants, DEFAULT_LOCATION } from "@/lib/amap";
import { filterRestaurants } from "@/lib/pickRestaurant";
import type { MealType } from "@/types/restaurant";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;

  const meal = searchParams.get("meal") as MealType | null;
  const lat = parseFloat(searchParams.get("lat") || String(DEFAULT_LOCATION.lat));
  const lng = parseFloat(searchParams.get("lng") || String(DEFAULT_LOCATION.lng));
  const radius = parseInt(searchParams.get("radius") || "3000", 10);
  const area = searchParams.get("area") || undefined;

  if (!meal || !["breakfast", "lunch", "dinner"].includes(meal)) {
    return NextResponse.json(
      { error: "Invalid meal parameter. Use breakfast, lunch, or dinner." },
      { status: 400 }
    );
  }

  const amapKey = process.env.AMAP_WEB_KEY;
  let restaurants = seedRestaurants;
  let source: "amap" | "seed" = "seed";

  if (amapKey && amapKey !== "your_amap_web_service_key_here") {
    try {
      const amapResults = await fetchAmapRestaurants({
        meal,
        lat,
        lng,
        radius,
        area,
        key: amapKey,
      });

      if (amapResults.length > 0) {
        restaurants = amapResults;
        source = "amap";
      }
    } catch (error) {
      console.error("Amap API fallback to seed:", error);
    }
  }

  const filtered = filterRestaurants({
    meal,
    area: area && area !== "不限" ? area : undefined,
    restaurants,
  });

  return NextResponse.json({
    restaurants: filtered.length > 0 ? filtered : restaurants.filter((r) => r.mealTypes.includes(meal)),
    source,
    count: filtered.length || restaurants.filter((r) => r.mealTypes.includes(meal)).length,
  });
}
