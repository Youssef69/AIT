import { XMLParser } from "fast-xml-parser";
import { logger } from "./logger";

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

const COUNTRY_FLAGS: Record<string, string> = {
  USD: "🇺🇸", EUR: "🇪🇺", GBP: "🇬🇧", JPY: "🇯🇵", CAD: "🇨🇦",
  AUD: "🇦🇺", NZD: "🇳🇿", CHF: "🇨🇭", CNY: "🇨🇳", SEK: "🇸🇪",
  NOK: "🇳🇴", DKK: "🇩🇰", SGD: "🇸🇬", HKD: "🇭🇰", KRW: "🇰🇷",
  BRL: "🇧🇷", MXN: "🇲🇽", ZAR: "🇿🇦", INR: "🇮🇳",
};

interface CacheEntry {
  events: CalendarEvent[];
  fetchedAt: number;
}

const CACHE_MS = 30 * 60 * 1000;
let cache: CacheEntry | null = null;

/**
 * Determine if a given UTC date falls in US Eastern Daylight Time (EDT, UTC-4).
 * EDT runs from 2nd Sunday in March → 1st Sunday in November.
 */
function isEDT(utcMs: number): boolean {
  const d = new Date(utcMs);
  const year = d.getUTCFullYear();

  const nthSunday = (month: number, n: number): Date => {
    const first = new Date(Date.UTC(year, month, 1));
    const dayOfWeek = first.getUTCDay();
    const firstSunday = 1 + ((7 - dayOfWeek) % 7);
    return new Date(Date.UTC(year, month, firstSunday + (n - 1) * 7));
  };

  // EDT starts: 2nd Sunday in March at 2:00 AM ET (which is 7:00 AM UTC in EST → at the transition it's 2:00 AM EST = 7:00 UTC)
  const edtStart = nthSunday(2, 2); // month=2 → March (0-indexed)
  edtStart.setUTCHours(7, 0, 0, 0); // 2 AM EST = 7 AM UTC

  // EDT ends: 1st Sunday in November at 2:00 AM ET (2:00 AM EDT = 6:00 UTC)
  const edtEnd = nthSunday(10, 1); // month=10 → November
  edtEnd.setUTCHours(6, 0, 0, 0); // 2 AM EDT = 6 AM UTC

  return utcMs >= edtStart.getTime() && utcMs < edtEnd.getTime();
}

/**
 * Parse a Forex Factory time string ("2:30pm", "11:00pm", "All Day") in Eastern Time → UTC ms.
 * Returns null for "All Day" / "Tentative" entries.
 */
function parseFFTimeToUTC(dateStr: string, timeStr: string): number | null {
  if (!timeStr || timeStr === "" || /all day|tentative/i.test(timeStr)) return null;

  // Parse date: "MM-DD-YYYY"
  const [mm, dd, yyyy] = dateStr.split("-").map(Number);
  if (!mm || !dd || !yyyy) return null;

  // Parse time: "2:30pm" or "11:00am"
  const match = /^(\d{1,2}):(\d{2})(am|pm)$/i.exec(timeStr.trim());
  if (!match) return null;

  let hours = parseInt(match[1]!, 10);
  const minutes = parseInt(match[2]!, 10);
  const ampm = match[3]!.toLowerCase();

  if (ampm === "pm" && hours !== 12) hours += 12;
  if (ampm === "am" && hours === 12) hours = 0;

  // Assume EST (UTC-5) initially to check if it's EDT
  const etOffsetGuess = -5;
  const guessMs = Date.UTC(yyyy!, mm! - 1, dd!, hours - etOffsetGuess, minutes, 0, 0);
  const etOffset = isEDT(guessMs) ? -4 : -5;
  return Date.UTC(yyyy!, mm! - 1, dd!, hours - etOffset, minutes, 0, 0);
}

async function fetchWeek(url: string): Promise<CalendarEvent[]> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10_000);
    const resp = await fetch(url, {
      signal: controller.signal,
      headers: { "User-Agent": "Mozilla/5.0 (compatible; Ortogonex/1.0)" },
    });
    clearTimeout(timer);
    if (!resp.ok) return [];

    const text = await resp.text();
    const parser = new XMLParser({ ignoreAttributes: false, cdataPropName: "__cdata", isArray: () => false });
    const parsed = parser.parse(text);

    const rawEvents = parsed?.weeklyevents?.event;
    if (!rawEvents) return [];
    const events: unknown[] = Array.isArray(rawEvents) ? rawEvents : [rawEvents];

    return events.flatMap((e: unknown) => {
      const ev = e as Record<string, unknown>;
      const get = (key: string): string => {
        const v = ev[key];
        if (typeof v === "string") return v;
        if (typeof v === "object" && v !== null) {
          const cdata = (v as Record<string, unknown>)["__cdata"];
          if (typeof cdata === "string") return cdata;
        }
        return "";
      };

      const title = get("title");
      const country = get("country").toUpperCase();
      const dateStr = get("date");
      const timeStr = get("time");
      const impact = get("impact") as CalendarEvent["impact"];
      const forecast = get("forecast");
      const previous = get("previous");
      const rawUrl = get("url");

      if (!title || !dateStr) return [];

      const utcTimestamp = parseFFTimeToUTC(dateStr, timeStr);
      if (utcTimestamp === null) return [];

      const id = Buffer.from(`${title}|${country}|${dateStr}|${timeStr}`).toString("base64").slice(0, 20);

      return [{
        id,
        title,
        country,
        flag: COUNTRY_FLAGS[country] ?? "🌐",
        date: dateStr,
        time: timeStr,
        utcTimestamp,
        impact,
        forecast,
        previous,
        url: rawUrl,
      } satisfies CalendarEvent];
    });
  } catch (err) {
    logger.error({ err }, "Failed to fetch FF calendar");
    return [];
  }
}

export async function getCalendarEvents(hoursWindow = 72): Promise<{ events: CalendarEvent[]; fetchedAt: number }> {
  const now = Date.now();

  if (cache && now - cache.fetchedAt < CACHE_MS) {
    return { events: filterWindow(cache.events, hoursWindow, now), fetchedAt: cache.fetchedAt };
  }

  const [thisWeek, nextWeek] = await Promise.all([
    fetchWeek("https://nfs.faireconomy.media/ff_calendar_thisweek.xml"),
    fetchWeek("https://nfs.faireconomy.media/ff_calendar_nextweek.xml"),
  ]);

  const all = [...thisWeek, ...nextWeek]
    .filter((e) => e.impact === "High" || e.impact === "Medium")
    .sort((a, b) => a.utcTimestamp - b.utcTimestamp);

  cache = { events: all, fetchedAt: now };
  logger.info({ count: all.length }, "Economic calendar refreshed");

  return { events: filterWindow(all, hoursWindow, now), fetchedAt: now };
}

function filterWindow(events: CalendarEvent[], hoursWindow: number, now: number): CalendarEvent[] {
  const from = now - 2 * 60 * 60 * 1000; // include 2h past events (for "just released" context)
  const to = now + hoursWindow * 60 * 60 * 1000;
  return events.filter((e) => e.utcTimestamp >= from && e.utcTimestamp <= to);
}

// Background refresh
setInterval(async () => {
  try {
    const now = Date.now();
    const [thisWeek, nextWeek] = await Promise.all([
      fetchWeek("https://nfs.faireconomy.media/ff_calendar_thisweek.xml"),
      fetchWeek("https://nfs.faireconomy.media/ff_calendar_nextweek.xml"),
    ]);
    const all = [...thisWeek, ...nextWeek]
      .filter((e) => e.impact === "High" || e.impact === "Medium")
      .sort((a, b) => a.utcTimestamp - b.utcTimestamp);
    cache = { events: all, fetchedAt: now };
    logger.info({ count: all.length }, "Economic calendar background refresh");
  } catch (err) {
    logger.error({ err }, "Economic calendar background refresh error");
  }
}, CACHE_MS);
