import { NextRequest, NextResponse } from "next/server";
import type { WeatherSummary } from "@/types";
import polyline from "polyline";

export async function POST(req: NextRequest) {
  const { polyline: enc, departureISO } = await req.json();
  const pts = enc ? polyline.decode(enc) : [];
  const now = new Date().toISOString();

  const segments = (pts.slice(0, 3) as [number, number][]).map(([lat, lng], i) => ({
    atISO: now,
    lat, lng,
    tempC: 28 + i,
    windKph: 12 + i,
    precipMm: i === 1 ? 2.0 : 0,
    note: i === 1 ? "Light rain possible" : undefined
  }));

  const payload: WeatherSummary = {
    segments,
    summary: "Light rain likely after noon near the ghat section; start early if possible."
  };
  return NextResponse.json(payload);
}