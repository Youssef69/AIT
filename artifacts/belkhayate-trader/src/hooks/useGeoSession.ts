import { useState, useEffect } from "react";
import { computeSessions, type TradingSession } from "@/lib/tradingSessionUtils";

export interface GeoData {
  timezone: string;
  city: string;
  country_name: string;
}

let cachedGeo: GeoData | null = null;
let fetchPromise: Promise<GeoData> | null = null;

async function fetchGeo(): Promise<GeoData> {
  if (cachedGeo) return cachedGeo;
  if (!fetchPromise) {
    fetchPromise = fetch("https://ipapi.co/json/", { signal: AbortSignal.timeout(6000) })
      .then((r) => r.json() as Promise<Record<string, unknown>>)
      .then((d) => {
        cachedGeo = {
          timezone: (d["timezone"] as string) || "UTC",
          city: (d["city"] as string) || "",
          country_name: (d["country_name"] as string) || "",
        };
        return cachedGeo;
      })
      .catch(() => {
        const fallback: GeoData = { timezone: "UTC", city: "", country_name: "" };
        cachedGeo = fallback;
        return fallback;
      });
  }
  return fetchPromise;
}

export function useGeoSession(): { sessions: TradingSession[]; geo: GeoData } {
  const [geo, setGeo] = useState<GeoData>({ timezone: "UTC", city: "", country_name: "" });
  const [sessions, setSessions] = useState<TradingSession[]>(() => computeSessions("UTC"));

  useEffect(() => {
    fetchGeo().then((g) => {
      setGeo(g);
      setSessions(computeSessions(g.timezone));
    });
  }, []);

  useEffect(() => {
    const update = () => setSessions(computeSessions(geo.timezone));
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [geo.timezone]);

  return { sessions, geo };
}
