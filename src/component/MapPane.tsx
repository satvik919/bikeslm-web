"use client";
import mapboxgl from "mapbox-gl";
import { useEffect, useRef } from "react";
import polyline from "polyline";

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN || "";

type Props = { encodedPolyline?: string };

export default function MapPane({ encodedPolyline }: Props) {
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    mapRef.current = new mapboxgl.Map({
      container: containerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [78.4867, 17.3850], // Hyderabad
      zoom: 10
    });

    return () => { mapRef.current?.remove(); mapRef.current = null; };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !encodedPolyline) return;

    const coords = polyline.decode(encodedPolyline).map(([lat, lng]) => [lng, lat]);
    const geojson = {
      type: "FeatureCollection",
      features: [{ type: "Feature", geometry: { type: "LineString", coordinates: coords } }]
    } as GeoJSON.FeatureCollection;

    if (map.getSource("route")) {
      (map.getSource("route") as mapboxgl.GeoJSONSource).setData(geojson);
    } else {
      map.on("load", () => {
        map.addSource("route", { type: "geojson", data: geojson });
        map.addLayer({
          id: "route-line",
          type: "line",
          source: "route",
          paint: { "line-width": 4 }
        });
        // fit bounds
        const bounds = new mapboxgl.LngLatBounds();
        coords.forEach(c => bounds.extend(c as [number, number]));
        map.fitBounds(bounds, { padding: 40 });
      });
    }
  }, [encodedPolyline]);

  return <div ref={containerRef} className="w-full h-[70vh] rounded-md border" />;
}