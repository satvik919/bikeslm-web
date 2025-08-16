export type Stop = {
  id: string;
  kind: "fuel" | "food" | "stay" | "mechanic" | "poi";
  name: string;
  lat: number;
  lng: number;
  meta?: Record<string, unknown>;
};

export type RoutePlan = {
  name: string;
  polyline: string; // encoded polyline
  distanceKm: number;
  durationMin: number;
  elevationGain?: number;
  suggestedStops: Stop[];
};

export type WeatherSegment = {
  atISO: string;
  lat: number;
  lng: number;
  tempC?: number;
  windKph?: number;
  precipMm?: number;
  note?: string;
};

export type WeatherSummary = {
  segments: WeatherSegment[];
  summary: string;
};

export type MaintenanceGuide = {
  id: string;
  models: string[];
  title: string;
  steps: string[];
  tags: string[];
};