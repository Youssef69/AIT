import { useState, useEffect, useCallback, useRef } from "react";

export interface CalendarEvent {
  id: string;
  title: string;
  country: string;
  flag: string;
  date: string;
  time: string;
  utcTimestamp: number;
  impact: "High" | "Medium" | "Low" | "Holiday" | "Non-Economic";
  forecast: string;
  previous: string;
  url: string;
}

const POLL_MS = 5 * 60 * 1000;
const ALERT_THRESHOLD_MS = 15 * 60 * 1000;
const HIGH_IMPACT_ONLY = ["High"] as const;

export function useEconomicCalendar() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastFetch, setLastFetch] = useState<number>(0);
  const notifiedIds = useRef<Set<string>>(new Set());

  const fetchEvents = useCallback(async () => {
    try {
      const res = await fetch("/api/calendar?hours=48");
      if (!res.ok) return;
      const json = await res.json() as { events: CalendarEvent[] };
      setEvents(json.events);
      setLastFetch(Date.now());
    } catch {
      // silent — don't disrupt the app if calendar fails
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();
    const timer = setInterval(fetchEvents, POLL_MS);
    return () => clearInterval(timer);
  }, [fetchEvents]);

  // Notification logic — fires when a High-impact event is ≤ 15 min away
  useEffect(() => {
    if (events.length === 0) return;

    const check = () => {
      const now = Date.now();
      events
        .filter((e) => (HIGH_IMPACT_ONLY as readonly string[]).includes(e.impact))
        .forEach((e) => {
          const diff = e.utcTimestamp - now;
          if (diff > 0 && diff <= ALERT_THRESHOLD_MS && !notifiedIds.current.has(e.id)) {
            notifiedIds.current.add(e.id);
            const minsLeft = Math.ceil(diff / 60_000);
            if (Notification.permission === "granted") {
              try {
                new Notification(`⚡ HIGH IMPACT — ${e.flag} ${e.country}`, {
                  body: `${e.title} in ${minsLeft} min\nForecast: ${e.forecast || "—"}  Previous: ${e.previous || "—"}`,
                  icon: "/ortogonex-logo.svg",
                  tag: e.id,
                });
              } catch {
                // ignore notification errors
              }
            }
          }
        });
    };

    check();
    const timer = setInterval(check, 30_000);
    return () => clearInterval(timer);
  }, [events]);

  const upcoming = events.filter((e) => e.utcTimestamp > Date.now() - 2 * 60 * 1000);
  const nextHigh = upcoming.find((e) => e.impact === "High");
  const imminent = upcoming.filter((e) => {
    const diff = e.utcTimestamp - Date.now();
    return diff > 0 && diff <= ALERT_THRESHOLD_MS && e.impact === "High";
  });

  return { events, upcoming, nextHigh, imminent, loading, lastFetch, refetch: fetchEvents };
}

export function formatCountdown(utcTimestamp: number): string {
  const diff = utcTimestamp - Date.now();
  if (diff < 0) {
    const ago = Math.floor(-diff / 60_000);
    if (ago < 60) return `${ago}m ago`;
    return `${Math.floor(ago / 60)}h ago`;
  }
  const totalMin = Math.ceil(diff / 60_000);
  if (totalMin < 60) return `in ${totalMin}m`;
  const h = Math.floor(totalMin / 60);
  const m = totalMin % 60;
  return m > 0 ? `in ${h}h ${m}m` : `in ${h}h`;
}
