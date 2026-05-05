import { useGeoSession } from "@/hooks/useGeoSession";
import { cn } from "@/lib/utils";

const STATUS_STYLES: Record<string, { pill: string; dot: string; label: string }> = {
  OPEN:    { pill: "bg-emerald-500/15 border-emerald-500/30 text-emerald-300", dot: "bg-emerald-400 animate-pulse", label: "OPEN" },
  OVERLAP: { pill: "bg-red-500/20 border-red-500/40 text-red-300",            dot: "bg-red-400 animate-pulse",     label: "OVERLAP" },
  CLOSED:  { pill: "bg-white/5 border-white/10 text-muted-foreground/50",     dot: "bg-zinc-600",                  label: "CLOSED" },
};

export function TradingSessionBlock() {
  const { sessions, geo } = useGeoSession();
  const safeSessions = Array.isArray(sessions) ? sessions : [];
  const hasOverlap = safeSessions.some((s) => s.status === "OVERLAP");
  const activeSessions = safeSessions.filter((s) => s.isActive);

  return (
    <div className="rounded-lg border border-red-500/25 bg-[#FF0000]/5 px-3 py-2.5 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] font-mono font-bold text-red-400 uppercase tracking-widest">
            Trading Sessions
          </span>
          {activeSessions.length === 0 && (
            <span className="text-[9px] font-mono text-muted-foreground/60 ml-1">· Markets Closed</span>
          )}
        </div>
        {geo.city && (
          <span className="text-[9px] font-mono text-muted-foreground/60">
            {geo.city}{geo.country_name ? `, ${geo.country_name}` : ""} · {geo.timezone}
          </span>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {safeSessions.map((s) => {
          const st = STATUS_STYLES[s.status] ?? STATUS_STYLES["CLOSED"];
          return (
            <div
              key={s.name}
              className={cn(
                "flex items-center gap-1.5 px-2 py-1 rounded border text-[10px] font-mono font-semibold",
                st.pill,
              )}
              title={`${s.opensAt_local} – ${s.closesAt_local} (local time)`}
            >
              <div className={cn("w-1.5 h-1.5 rounded-full shrink-0", st.dot)} />
              <span>{s.flag} {s.name}</span>
              <span className="opacity-60 font-normal">{st.label}</span>
              {s.isActive && (
                <span className="opacity-50 font-normal">
                  · closes {s.closesAt_local}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {hasOverlap && (
        <div className="flex items-center gap-1.5 border-t border-white/8 pt-1.5 text-[9px] font-mono text-amber-400">
          <span className="text-amber-400">⚡</span>
          <span>London / New York OVERLAP — Peak Volatility · 13:00–17:00 UTC</span>
        </div>
      )}
    </div>
  );
}
