"use client";
import { useState } from "react";
import MapPane from "@/components/MapPane";

type PlanForm = { start: string; end: string };

export default function Home() {
  const [plan, setPlan] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState<PlanForm>({ start: "Hyderabad", end: "Hyderabad" });
  const [weather, setWeather] = useState<any>(null);

  async function handlePlan() {
    setLoading(true);
    const res = await fetch("/api/plan-route", { method: "POST", body: JSON.stringify(form) });
    const data = await res.json();
    setPlan(data);
    setLoading(false);
  }

  async function handleWeather() {
    if (!plan?.polyline) return;
    const res = await fetch("/api/weather", {
      method: "POST",
      body: JSON.stringify({ polyline: plan.polyline, departureISO: new Date().toISOString() })
    });
    const data = await res.json();
    setWeather(data);
  }

  return (
    <main className="p-4 max-w-6xl mx-auto space-y-4">
      <h1 className="text-2xl font-semibold">Bike SLM — Web MVP</h1>

      <div className="grid md:grid-cols-3 gap-3">
        <div className="md:col-span-1 space-y-3">
          <div className="space-y-2">
            <label className="block text-sm font-medium">Start</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={form.start}
              onChange={(e)=>setForm(f=>({ ...f, start: e.target.value }))}
              placeholder="Hyderabad"
            />
            <label className="block text-sm font-medium">End</label>
            <input
              className="w-full border rounded px-3 py-2"
              value={form.end}
              onChange={(e)=>setForm(f=>({ ...f, end: e.target.value }))}
              placeholder="Hyderabad"
            />
            <button
              className="w-full bg-black text-white rounded py-2 disabled:opacity-50"
              onClick={handlePlan}
              disabled={loading}
            >
              {loading ? "Planning…" : "Plan loop"}
            </button>
            <button
              className="w-full border rounded py-2"
              onClick={handleWeather}
              disabled={!plan}
            >
              Check weather on route
            </button>
          </div>

          <div className="text-sm">
            {plan && (
              <div className="mt-3 space-y-1">
                <div><b>Plan:</b> {plan.name}</div>
                <div>Distance: {plan.distanceKm} km</div>
                <div>Time: {plan.durationMin} min</div>
                {plan.elevationGain ? <div>Elevation gain: {plan.elevationGain} m</div> : null}
              </div>
            )}

            {weather && (
              <div className="mt-4 space-y-1">
                <div className="font-medium">Weather summary</div>
                <div>{weather.summary}</div>
              </div>
            )}
          </div>
        </div>

        <div className="md:col-span-2">
          <MapPane encodedPolyline={plan?.polyline} />
        </div>
      </div>
    </main>
  );
}