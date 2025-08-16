import { NextRequest, NextResponse } from "next/server";
import polyline from "polyline";
import type { RoutePlan, Stop } from "@/types";

export async function POST(req: NextRequest) {
  const { start = "Hyderabad", end = "Hyderabad" } = await req.json();

  // A tiny square loop (dummy) near Hyderabad (lat, lng pairs):
  const coords: [number, number][] = [
    [17.3850, 78.4867],
    [17.4350, 78.5867],
    [17.3350, 78.5867],
    [17.3850, 78.4867],
  ];
  const encoded = polyline.encode(coords.map(([lat,lng]) => [lat, lng]));

  const stops: Stop[] = [
    { id: "fuel1", kind: "fuel", name: "Fuel Stop A", lat: 17.415, lng: 78.56 },
    { id: "food1", kind: "food", name: "Lunch Point", lat: 17.36, lng: 78.57 }
  ];

  const plan: RoutePlan = {
    name: `${start} ↔ ${end} Loop`,
    polyline: encoded,
    distanceKm: 60,
    durationMin: 90,
    elevationGain: 250,
    suggestedStops: stops
  };

  return NextResponse.json(plan);
}