import { useState, useEffect, useRef } from "react";
import { Bell, BellOff, ExternalLink, CalendarClock } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEconomicCalendar, formatCountdown, type CalendarEvent } from "@/hooks/useEconomicCalendar";

const IMPACT_STYLE: Record<string, { dot: string; text: string; pill: string }> = {
  High:   { dot: "bg-red-500 animate-pulse", text: "text-red-400",    pill: "bg-red-500/15 border-red-500/30 text-red-300" },
  Medium: { dot: "bg-amber-400",             text: "text-amber-400",  pill: "bg-amber-400/15 border-amber-400/30 text-amber-300" },
};

function CountdownTick({ utcTimestamp }: { utcTimestamp: number }) {
  const [label, setLabel] = useState(() => formatCountdown(utcTimestamp));
  useEffect(() => {
    const t = setInterval(() => setLabel(formatCountdown(utcTimestamp)), 15_000);
    return () => clearInterval(t);
  }, [utcTimestamp]);
  const diff = utcTimestamp - Date.now();
  const isImminent = diff > 0 && diff <= 15 * 60 * 1000;
  return (
    <span className={cn(
      "text-[9px] font-mono font-bold shrink-0",
      isImminent ? "text-red-400 animate-pulse" : "text-muted-foreground/60"
    )}>
      {label}
    </span>
  );
}

function EventRow({ event }: { event: CalendarEvent }) {
  const style = IMPACT_STYLE[event.impact] ?? IMPACT_STYLE["Medium"]!;
  const diff = event.utcTimestamp - Date.now();
  const isImminent = diff > 0 && diff <= 15 * 60 * 1000;

  return (
    <a
      href={event.url || "#"}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "flex items-start gap-2 px-2 py-1.5 rounded-md transition-colors group",
        isImminent
          ? "bg-red-500/10 border border-red-500/20"
          : "hover:bg-white/[0.03] border border-transparent"
      )}
    >
      <div className={cn("w-1.5 h-1.5 rounded-full shrink-0 mt-1", style.dot)} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1 mb-0.5">
          <span className="text-[9px] font-mono font-bold text-white/50">{event.flag} {event.country}</span>
          <span className={cn("text-[8px] font-mono font-bold px-1 py-px rounded border", style.pill)}>
            {event.impact.toUpperCase()}
          </span>
          {isImminent && (
            <span className="text-[8px] font-mono font-bold px-1 py-px rounded bg-red-500/20 border border-red-500/30 text-red-300 animate-pulse">
              ⚡ NOW
            </span>
          )}
        </div>
        <p className="text-[10px] text-foreground/80 leading-tight truncate font-medium">{event.title}</p>
        {(event.forecast || event.previous) && (
          <div className="flex gap-2 mt-0.5">
            {event.forecast && (
              <span className="text-[8px] font-mono text-muted-foreground/50">
                F: <span className="text-white/40">{event.forecast}</span>
              </span>
            )}
            {event.previous && (
              <span className="text-[8px] font-mono text-muted-foreground/50">
                P: <span className="text-white/40">{event.previous}</span>
              </span>
            )}
          </div>
        )}
      </div>
      <CountdownTick utcTimestamp={event.utcTimestamp} />
    </a>
  );
}

export function EconomicCalendarWidget() {
  const { upcoming, imminent, loading } = useEconomicCalendar();
  const [notifEnabled, setNotifEnabled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const hasAskedRef = useRef(false);

  // Determine notification permission state on mount
  useEffect(() => {
    if ("Notification" in window) {
      setNotifEnabled(Notification.permission === "granted");
    }
  }, []);

  // Auto-expand if something is imminent
  useEffect(() => {
    if (imminent.length > 0) setExpanded(true);
  }, [imminent.length]);

  const enableNotifications = async () => {
    if (hasAskedRef.current) return;
    hasAskedRef.current = true;
    const perm = await Notification.requestPermission();
    setNotifEnabled(perm === "granted");
  };

  const visibleEvents = expanded ? upcoming.slice(0, 8) : upcoming.slice(0, 3);
  const hasMore = upcoming.length > 3;

  if (loading) return null;
  if (upcoming.length === 0) return null;

  const hasImminent = imminent.length > 0;

  return (
    <div className={cn(
      "rounded-lg border px-3 py-2.5 flex flex-col gap-2 transition-colors",
      hasImminent
        ? "border-red-500/40 bg-red-500/8"
        : "border-amber-400/20 bg-amber-400/4"
    )}>
      {/* Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setExpanded((p) => !p)}
          className="flex items-center gap-1.5 group flex-1 text-left"
        >
          <CalendarClock className={cn(
            "w-3 h-3 shrink-0",
            hasImminent ? "text-red-400 animate-pulse" : "text-amber-400"
          )} />
          <span className={cn(
            "text-[10px] font-mono font-bold uppercase tracking-widest",
            hasImminent ? "text-red-400" : "text-amber-400"
          )}>
            {hasImminent ? `⚡ ALERT — ${imminent.length} imminent` : "Econ Calendar"}
          </span>
          {!hasImminent && (
            <span className="text-[9px] font-mono text-muted-foreground/50 ml-1">
              {upcoming.length} event{upcoming.length !== 1 ? "s" : ""}
            </span>
          )}
        </button>

        <button
          onClick={notifEnabled ? undefined : enableNotifications}
          title={notifEnabled ? "Notifications active" : "Enable browser notifications"}
          className={cn(
            "w-5 h-5 flex items-center justify-center rounded transition-colors shrink-0",
            notifEnabled
              ? "text-amber-400/70"
              : "text-muted-foreground/40 hover:text-amber-400"
          )}
        >
          {notifEnabled ? <Bell className="w-3 h-3" /> : <BellOff className="w-3 h-3" />}
        </button>
      </div>

      {/* Events */}
      <div className="flex flex-col gap-0.5">
        {visibleEvents.map((e) => (
          <EventRow key={e.id} event={e} />
        ))}
      </div>

      {hasMore && (
        <button
          onClick={() => setExpanded((p) => !p)}
          className="text-[9px] font-mono text-muted-foreground/40 hover:text-muted-foreground/70 text-center transition-colors"
        >
          {expanded ? "Show less ↑" : `+${upcoming.length - 3} more events ↓`}
        </button>
      )}

      <a
        href="https://www.forexfactory.com/calendar"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-1 text-[8px] font-mono text-muted-foreground/30 hover:text-muted-foreground/60 transition-colors border-t border-white/5 pt-1.5"
      >
        <ExternalLink className="w-2.5 h-2.5" />
        Source: ForexFactory.com
      </a>
    </div>
  );
}

// ─── Imminent alert banner (shown at the top of the page) ─────────────────────
export function ImminentAlertBanner() {
  const { imminent } = useEconomicCalendar();
  if (imminent.length === 0) return null;

  const first = imminent[0]!;
  const diff = first.utcTimestamp - Date.now();
  const mins = Math.ceil(diff / 60_000);

  return (
    <div className="fixed top-3 left-1/2 -translate-x-1/2 z-50 pointer-events-auto">
      <a
        href={first.url || "https://www.forexfactory.com/calendar"}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 px-4 py-2.5 rounded-xl shadow-2xl border border-red-500/50 bg-[#1a0000]/95 backdrop-blur text-sm font-mono hover:border-red-500/70 transition-colors"
      >
        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
        <span className="text-red-300 font-bold">
          ⚡ HIGH IMPACT in {mins}m
        </span>
        <span className="text-white/70">
          {first.flag} {first.country} — {first.title}
        </span>
        {first.forecast && (
          <span className="text-white/40 text-xs">
            Forecast: {first.forecast}
          </span>
        )}
        {imminent.length > 1 && (
          <span className="text-red-400/60 text-xs">+{imminent.length - 1} more</span>
        )}
      </a>
    </div>
  );
}
