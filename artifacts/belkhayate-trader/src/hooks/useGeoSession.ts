import { useState, useEffect } from "react";
import { computeSessions, type TradingSession } from "@/lib/tradingSessionUtils";

export interface GeoData {
  timezone: string;
  city: string;
  country_name: string;
}

const FIXED_TZ: GeoData = {
  timezone: "America/Los_Angeles",
  city: "Pacific Time",
  country_name: "US",
};

export function useGeoSession(): { sessions: TradingSession[]; geo: GeoData } {
  const [sessions, setSessions] = useState<TradingSession[]>(() =>
    computeSessions(FIXED_TZ.timezone)
  );

  useEffect(() => {
    const update = () => setSessions(computeSessions(FIXED_TZ.timezone));
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, []);

  return { sessions, geo: FIXED_TZ };
}
