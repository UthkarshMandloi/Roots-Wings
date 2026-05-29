import { NextResponse } from "next/server";
import { getRecommendations, type RecommendationInput } from "@/lib/recommendations";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as RecommendationInput;

  return NextResponse.json({
    recommendations: getRecommendations(body)
  });
}
