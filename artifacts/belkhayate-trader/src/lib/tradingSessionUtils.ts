export interface TradingSession {
  name: string;
  flag: string;
  status: "OPEN" | "CLOSED" | "OVERLAP";
  opensAt_UTC: string;
  closesAt_UTC: string;
  opensAt_local: string;
  closesAt_local: string;
  isActive: boolean;
}

const SESSIONS_DEF = [
  { name: "Sydney",   flag: "🇦🇺", openH: 22, openM: 0, closeH:  7, closeM: 0, crossesMidnight: true  },
  { name: "Tokyo",    flag: "🇯🇵", openH:  0, openM: 0, closeH:  9, closeM: 0, crossesMidnight: false },
  { name: "London",   flag: "🇬🇧", openH:  8, openM: 0, closeH: 17, closeM: 0, crossesMidnight: false },
  { name: "New York", flag: "🇺🇸", openH: 13, openM: 0, closeH: 22, closeM: 0, crossesMidnight: false },
] as const;

function isMarketWeekend(utcNow: Date): boolean {
  const day = utcNow.getUTCDay();
  if (day === 6) return true;
  if (day === 0 && utcNow.getUTCHours() < 22) return true;
  return false;
}

function isSessionOpen(
  openH: number, openM: number,
  closeH: number, closeM: number,
  crossesMidnight: boolean,
  nowMin: number,
): boolean {
  const open  = openH  * 60 + openM;
  const close = closeH * 60 + closeM;
  if (crossesMidnight) return nowMin >= open || nowMin < close;
  return nowMin >= open && nowMin < close;
}

function padTime(h: number, m: number): string {
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

function utcLabel(h: number, m: number): string {
  return `${padTime(h, m)} UTC`;
}

function localLabel(h: number, m: number, timezone: string): string {
  try {
    const ref = new Date();
    ref.setUTCHours(h, m, 0, 0);
    return ref.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: timezone,
    });
  } catch {
    return padTime(h, m);
  }
}

export function computeSessions(timezone = "UTC"): TradingSession[] {
  const now = new Date();
  const nowMin = now.getUTCHours() * 60 + now.getUTCMinutes();
  const weekend = isMarketWeekend(now);

  const londonNYOverlap = !weekend && nowMin >= 13 * 60 && nowMin < 17 * 60;

  return SESSIONS_DEF.map((s) => {
    const active = weekend
      ? false
      : isSessionOpen(s.openH, s.openM, s.closeH, s.closeM, s.crossesMidnight, nowMin);

    let status: TradingSession["status"] = active ? "OPEN" : "CLOSED";
    if (active && londonNYOverlap && (s.name === "London" || s.name === "New York")) {
      status = "OVERLAP";
    }

    return {
      name: s.name,
      flag: s.flag,
      status,
      opensAt_UTC: utcLabel(s.openH, s.openM),
      closesAt_UTC: utcLabel(s.closeH, s.closeM),
      opensAt_local: localLabel(s.openH, s.openM, timezone),
      closesAt_local: localLabel(s.closeH, s.closeM, timezone),
      isActive: active,
    };
  });
}
