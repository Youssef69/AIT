export interface MarketStatus {
  closed: boolean;
  reason: string;
  nextOpen: string;
}

const FIXED_HOLIDAYS_MMDD = [
  "01-01",
  "12-25",
  "12-26",
];

const VARIABLE_HOLIDAYS = new Set([
  "2025-04-18",
  "2026-04-03",
  "2027-03-26",
  "2025-11-27",
  "2026-11-26",
  "2027-11-25",
  "2025-01-20",
  "2026-01-19",
  "2026-05-25",
  "2026-07-03",
  "2026-09-07",
  "2027-01-18",
  "2027-05-31",
  "2027-07-05",
]);

export function isMarketClosed(): MarketStatus {
  const now = new Date();
  const utcDay = now.getUTCDay();
  const utcHour = now.getUTCHours();

  if (utcDay === 6) {
    return {
      closed: true,
      reason: "WEEKEND_SATURDAY",
      nextOpen: "Sunday 22:00 UTC (Sydney open)",
    };
  }

  if (utcDay === 0 && utcHour < 22) {
    const hoursLeft = 22 - utcHour;
    return {
      closed: true,
      reason: "WEEKEND_SUNDAY",
      nextOpen: `Sunday — Sydney opens in ${hoursLeft}h (22:00 UTC)`,
    };
  }

  const mm = String(now.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(now.getUTCDate()).padStart(2, "0");
  const yyyy = now.getUTCFullYear();
  const mmdd = `${mm}-${dd}`;
  const yyyymmdd = `${yyyy}-${mm}-${dd}`;

  if (FIXED_HOLIDAYS_MMDD.includes(mmdd)) {
    return {
      closed: true,
      reason: "HOLIDAY",
      nextOpen: "Tomorrow 00:00 UTC (regular open)",
    };
  }

  if (VARIABLE_HOLIDAYS.has(yyyymmdd)) {
    return {
      closed: true,
      reason: "HOLIDAY",
      nextOpen: "Tomorrow 00:00 UTC (regular open)",
    };
  }

  return { closed: false, reason: "", nextOpen: "" };
}

export function getMarketClosedLabel(status: MarketStatus): string {
  if (status.reason === "WEEKEND_SATURDAY") return "WEEKEND — SATURDAY";
  if (status.reason === "WEEKEND_SUNDAY") return "WEEKEND — SUNDAY";
  if (status.reason === "HOLIDAY") return "MARKET HOLIDAY";
  return "MARKETS CLOSED";
}
