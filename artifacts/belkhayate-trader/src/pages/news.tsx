import { useEffect, useState, useCallback } from "react";
import { RefreshCw, Newspaper } from "lucide-react";
import { isMarketClosed, getMarketClosedLabel } from "../lib/marketStatusUtils";

interface Figure {
  label: string;
  value: string;
  consensus?: string;
  previous?: string;
  beat?: boolean;
}

interface MarketCell {
  direction: string;
  bias: string;
  intensity: string;
  reason: string;
}

interface WeekendAnalysis {
  essential: string;
  impact: string;
  watchlist: string;
  sentiment: "POSITIVE" | "NEGATIVE" | "NEUTRAL";
}

interface NewsItem {
  id: string;
  type: "MACRO" | "GEO";
  title: string;
  summary: string;
  source: string;
  pubDate: string;
  minutesAgo: number;
  link: string;
  figures: Figure[];
  commentary: string;
  market_impact: {
    GC: MarketCell;
    CL: MarketCell;
    ES: MarketCell;
    BTC: MarketCell;
    DX: MarketCell;
    ZN: MarketCell;
    HG: MarketCell;
    "6J": MarketCell;
  };
  regime: "RISK_ON" | "RISK_OFF" | "NEUTRAL";
  urgency: "HIGH" | "MEDIUM" | "LOW";
  weekendAnalysis?: WeekendAnalysis | null;
}

interface NewsPageData {
  lastUpdated: string;
  nextUpdate: string;
  totalCount: number;
  macro: NewsItem[];
  geo: NewsItem[];
}

type TypeFilter = "ALL" | "MACRO" | "GEO";
type RegimeFilter = "ALL" | "RISK_ON" | "RISK_OFF";

function timeAgoLabel(min: number) {
  if (min === 0) return "just now";
  if (min === 1) return "1 min ago";
  return `${min} min ago`;
}

function formatNewsDate(pubDate: string): string {
  try {
    const d = new Date(pubDate);
    return d.toLocaleDateString("en-US", {
      weekday: "long", day: "2-digit", month: "long", year: "numeric",
      hour: "2-digit", minute: "2-digit", timeZone: "UTC",
    });
  } catch {
    return pubDate;
  }
}

function RegimeBadge({ regime }: { regime: NewsItem["regime"] }) {
  const configMap: Record<string, { bg: string; color: string; border: string }> = {
    RISK_OFF: { bg: "rgba(239,68,68,0.1)", color: "#ef4444", border: "rgba(239,68,68,0.25)" },
    RISK_ON:  { bg: "rgba(0,211,149,0.1)",  color: "#00d395", border: "rgba(0,211,149,0.25)" },
    NEUTRAL:  { bg: "rgba(113,128,150,0.1)", color: "#718096", border: "rgba(113,128,150,0.25)" },
  };
  const config = configMap[regime] ?? configMap["NEUTRAL"]!;
  return (
    <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded"
      style={{ background: config.bg, color: config.color, border: `1px solid ${config.border}` }}>
      {regime.replace("_", " ")}
    </span>
  );
}

function UrgencyDot({ urgency }: { urgency: NewsItem["urgency"] }) {
  const color = urgency === "HIGH" ? "#ef4444" : urgency === "MEDIUM" ? "#f97316" : "#718096";
  return <span className="inline-block w-1.5 h-1.5 rounded-full" style={{ background: color }} />;
}

function MarketImpactGrid({ impact }: { impact: NewsItem["market_impact"] }) {
  const tickers = ["GC", "ZN", "ES", "6J", "DX", "BTC", "CL", "HG"] as const;
  return (
    <div>
      <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-2">
        IMPACT ON 8 MARKETS
      </p>
      <div className="grid grid-cols-2 gap-1">
        {tickers.map((ticker) => {
          const cell = impact[ticker];
          const isBull = cell.bias === "BULLISH" || cell.bias === "HAUSSIER";
          const isBear = cell.bias === "BEARISH" || cell.bias === "BAISSIER";
          const dirColor = isBull ? "#00d395" : isBear ? "#ef4444" : "#f5a623";
          const intensityOpacity = (cell.intensity === "HIGH" || cell.intensity === "FORT") ? 1 : (cell.intensity === "MEDIUM" || cell.intensity === "MODÉRÉ") ? 0.7 : 0.45;
          const biasLabel = cell.bias === "HAUSSIER" ? "BULLISH" : cell.bias === "BAISSIER" ? "BEARISH" : cell.bias === "NEUTRE" ? "NEUTRAL" : cell.bias;
          const intensityLabel = cell.intensity === "FORT" ? "HIGH" : cell.intensity === "MODÉRÉ" ? "MEDIUM" : cell.intensity === "FAIBLE" ? "LOW" : cell.intensity;
          return (
            <div key={ticker} className="flex items-start gap-1.5 py-1 px-2 rounded" style={{ background: "rgba(255,255,255,0.02)" }}>
              <span className="font-mono font-bold text-xs text-white/60 w-7 shrink-0">{ticker}</span>
              <span className="text-sm font-bold" style={{ color: dirColor, opacity: intensityOpacity }}>{cell.direction}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <span className="text-[10px] font-mono font-semibold" style={{ color: dirColor, opacity: intensityOpacity }}>{biasLabel}</span>
                  <span className="text-[9px] font-mono px-1 rounded" style={{
                    background: `${dirColor}18`,
                    color: dirColor,
                    opacity: intensityOpacity,
                  }}>{intensityLabel}</span>
                </div>
                <p className="text-[9px] text-muted-foreground leading-tight truncate">{cell.reason}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SentimentIcon({ sentiment }: { sentiment: WeekendAnalysis["sentiment"] }) {
  if (sentiment === "POSITIVE") return <span style={{ color: "#00d395" }}>Positive</span>;
  if (sentiment === "NEGATIVE") return <span style={{ color: "#ef4444" }}>Negative</span>;
  return <span style={{ color: "#f5a623" }}>Neutral</span>;
}

function WeekendNewsCard({ item }: { item: NewsItem }) {
  const borderColor = item.type === "MACRO" ? "#ef4444" : "#f97316";
  const typeBg = item.type === "MACRO" ? "rgba(239,68,68,0.15)" : "rgba(249,115,22,0.15)";
  const wa = item.weekendAnalysis;

  return (
    <div className="rounded-xl overflow-hidden" style={{
      background: "#111318",
      border: "1px solid #1e2332",
      borderLeft: `3px solid ${borderColor}`,
    }}>
      <div className="flex flex-wrap items-center gap-2 px-4 pt-3 pb-2 border-b border-white/5">
        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded" style={{ background: typeBg, color: borderColor }}>
          {item.type === "MACRO" ? "MACRO" : "GEO"}
        </span>
        <span className="text-xs text-muted-foreground">{timeAgoLabel(item.minutesAgo)}</span>
        <span className="text-xs text-muted-foreground ml-auto italic">{item.source}</span>
      </div>

      <div className="px-4 py-3 space-y-3">
        <div>
          <p className="text-[10px] font-mono text-muted-foreground mb-1">
            NEWS — {formatNewsDate(item.pubDate).toUpperCase()}
          </p>
          <div className="border-t border-white/10 pt-2">
            <h3 className="text-[0.95rem] font-semibold text-white leading-snug">{item.title}</h3>
          </div>
        </div>

        {wa ? (
          <div className="rounded-lg p-3 space-y-3" style={{
            background: "rgba(255,0,0,0.03)",
            border: "1px solid rgba(255,0,0,0.1)",
          }}>
            <div className="border-t border-white/10" />
            <div>
              <p className="text-[10px] font-mono font-bold uppercase tracking-widest mb-1" style={{ color: "#FF0000" }}>
                KEY TAKEAWAY
              </p>
              <p className="text-[0.82rem] text-[#e2e8f0] leading-relaxed">{wa.essential}</p>
            </div>
            <div>
              <p className="text-[10px] font-mono font-bold uppercase tracking-widest mb-1" style={{ color: "#f5a623" }}>
                POTENTIAL MARKET IMPACT
              </p>
              <p className="text-[0.82rem] text-[#e2e8f0] leading-relaxed">{wa.impact}</p>
            </div>
            <div>
              <p className="text-[10px] font-mono font-bold uppercase tracking-widest mb-1" style={{ color: "#60a5fa" }}>
                WATCH AT MARKET OPEN
              </p>
              <p className="text-[0.82rem] text-[#e2e8f0] leading-relaxed">{wa.watchlist}</p>
            </div>
            <div className="flex items-center gap-2">
              <p className="text-[10px] font-mono font-bold uppercase tracking-widest" style={{ color: "#aaaaaa" }}>
                SENTIMENT:
              </p>
              <span className="text-sm font-bold font-mono">
                <SentimentIcon sentiment={wa.sentiment} />
              </span>
            </div>
            <div className="border-t border-white/10" />
            <p className="text-[10px] font-mono text-muted-foreground text-center tracking-wide">
              Analyst commentary only — markets closed
            </p>
          </div>
        ) : (
          item.summary && (
            <p className="text-[0.82rem] text-muted-foreground leading-relaxed">{item.summary}</p>
          )
        )}

        {item.link && (
          <a href={item.link} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-white transition-colors"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.15)", paddingBottom: "1px" }}>
            Read full article ↗
          </a>
        )}
      </div>
    </div>
  );
}

function NewsCard({ item }: { item: NewsItem }) {
  const borderColor = item.type === "MACRO" ? "#ef4444" : "#f97316";
  const typeBg = item.type === "MACRO" ? "rgba(239,68,68,0.15)" : "rgba(249,115,22,0.15)";
  return (
    <div className="rounded-xl overflow-hidden" style={{
      background: "#111318",
      border: "1px solid #1e2332",
      borderLeft: `3px solid ${borderColor}`,
    }}>
      <div className="flex flex-wrap items-center gap-2 px-4 pt-3 pb-2 border-b border-white/5">
        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded" style={{ background: typeBg, color: borderColor }}>
          {item.type === "MACRO" ? "MACRO" : "GEO"}
        </span>
        <RegimeBadge regime={item.regime} />
        <UrgencyDot urgency={item.urgency} />
        <span className="text-xs text-muted-foreground">{timeAgoLabel(item.minutesAgo)}</span>
        <span className="text-xs text-muted-foreground ml-auto italic">{item.source}</span>
      </div>

      <div className="px-4 py-3 space-y-3">
        <h3 className="text-[0.95rem] font-semibold text-white leading-snug">{item.title}</h3>

        {item.figures.length > 0 && (
          <div className="rounded-lg p-3 space-y-2" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
            <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">PUBLISHED FIGURES</p>
            {item.figures.map((fig, i) => (
              <div key={i} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-xs font-mono text-muted-foreground w-16">{fig.label}</span>
                <span className="text-base font-bold text-white">{fig.value}</span>
                {fig.consensus && (
                  <span className="text-xs text-muted-foreground">Consensus: <span className="text-white/70">{fig.consensus}</span></span>
                )}
                {fig.previous && (
                  <span className="text-xs text-muted-foreground">Previous: <span className="text-white/70">{fig.previous}</span></span>
                )}
                {fig.consensus !== undefined && (
                  <span className="text-xs font-bold" style={{ color: fig.beat ? "#00d395" : "#ef4444" }}>
                    {fig.beat ? "✓ BEAT" : "✗ MISS"}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}

        {item.commentary && (
          <div className="rounded-lg pl-3 pr-3 py-2.5" style={{
            background: "rgba(167,139,250,0.05)",
            borderLeft: "2px solid rgba(167,139,250,0.4)",
          }}>
            <p className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground mb-1.5">EXPERT ANALYSIS</p>
            <p className="text-[0.82rem] italic text-[#e2e8f0] leading-relaxed">{item.commentary}</p>
          </div>
        )}

        <MarketImpactGrid impact={item.market_impact} />

        {item.link && (
          <a href={item.link} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-white transition-colors"
            style={{ borderBottom: "1px solid rgba(255,255,255,0.15)", paddingBottom: "1px" }}>
            Read full article ↗
          </a>
        )}
      </div>
    </div>
  );
}

function MarketClosedBanner({ nextOpen, label }: { nextOpen: string; label: string }) {
  return (
    <div className="rounded-lg px-5 py-4" style={{
      background: "#1A0000",
      border: "1px solid rgba(255,0,0,0.25)",
      borderLeft: "4px solid #FF0000",
    }}>
      <div className="flex items-center gap-3 mb-2">
        <span className="font-mono font-bold text-white tracking-wider text-sm">
          MARKETS CLOSED — {label}
        </span>
      </div>
      <p className="text-sm text-white/80 mb-1">No active trading analysis.</p>
      <p className="text-sm text-white/80 mb-3">
        Next open: <span className="font-semibold text-white">{nextOpen}</span>
      </p>
      <p className="text-xs text-white/50 leading-relaxed">
        News below is commented for informational purposes by our AI analyst.
      </p>
    </div>
  );
}

function EmptyState({ lastUpdated }: { lastUpdated: string }) {
  const lastTime = lastUpdated ? new Date(lastUpdated).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }) : "--:--";
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
      <h2 className="text-lg font-semibold text-white">No news in the last 4 hours</h2>
      <p className="text-sm text-muted-foreground">Quiet markets — last check: {lastTime}</p>
      <p className="text-xs text-muted-foreground">Click <span className="text-white font-semibold">Refresh</span> to check again</p>
    </div>
  );
}

export default function NewsPage() {
  const [data, setData] = useState<NewsPageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("ALL");
  const [regimeFilter, setRegimeFilter] = useState<RegimeFilter>("ALL");

  const marketStatus = isMarketClosed();

  const fetchNews = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/news-page");
      if (!res.ok) throw new Error(`Server error ${res.status}`);
      const json = await res.json() as NewsPageData;
      setData(json);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to fetch news");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchNews(); }, [fetchNews]);

  useEffect(() => {
    if (!data) return;
    const ms = Math.max(0, new Date(data.nextUpdate).getTime() - Date.now());
    const timer = setTimeout(fetchNews, ms > 0 ? ms : 120_000);
    return () => clearTimeout(timer);
  }, [data, fetchNews]);

  const allItems = data ? [...data.macro, ...data.geo] : [];
  const filtered = allItems.filter((item) => {
    if (typeFilter !== "ALL" && item.type !== typeFilter) return false;
    if (regimeFilter !== "ALL" && item.regime !== regimeFilter) return false;
    return true;
  });

  const isWeekend = marketStatus.closed;

  return (
    <div className="p-6 space-y-5 min-h-full">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Newspaper className="w-6 h-6 text-primary" />
            Market Intelligence
          </h1>
          <p className="text-muted-foreground text-sm mt-1">
            Real-time macro and geopolitical news — AI-analyzed impact on 8 markets
          </p>
        </div>
        <div className="flex items-center gap-3">
          {data && (
            <span className="text-[10px] font-mono text-muted-foreground">
              Updated {new Date(data.lastUpdated).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
            </span>
          )}
          <button
            onClick={fetchNews}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-card text-sm font-mono text-muted-foreground hover:text-foreground hover:border-primary/30 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Market closed banner */}
      {isWeekend && (
        <MarketClosedBanner
          nextOpen={marketStatus.nextOpen}
          label={getMarketClosedLabel(marketStatus)}
        />
      )}

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {(["ALL", "MACRO", "GEO"] as TypeFilter[]).map((f) => (
          <button
            key={f}
            onClick={() => setTypeFilter(f)}
            className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all"
            style={{
              background: typeFilter === f ? "rgba(239,68,68,0.15)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${typeFilter === f ? "rgba(239,68,68,0.4)" : "rgba(255,255,255,0.08)"}`,
              color: typeFilter === f ? "#ef4444" : "rgba(255,255,255,0.5)",
            }}
          >
            {f}
          </button>
        ))}
        <div className="w-px h-6 bg-border self-center" />
        {(["ALL", "RISK_ON", "RISK_OFF"] as RegimeFilter[]).map((f) => (
          <button
            key={f}
            onClick={() => setRegimeFilter(f)}
            className="px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all"
            style={{
              background: regimeFilter === f ? "rgba(167,139,250,0.15)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${regimeFilter === f ? "rgba(167,139,250,0.4)" : "rgba(255,255,255,0.08)"}`,
              color: regimeFilter === f ? "#a78bfa" : "rgba(255,255,255,0.5)",
            }}
          >
            {f.replace("_", " ")}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading && !data && (
        <div className="flex flex-col items-center justify-center py-20 gap-3 text-muted-foreground">
          <RefreshCw className="w-8 h-8 animate-spin" />
          <p className="text-sm font-mono">Fetching and analyzing news…</p>
          <p className="text-xs opacity-50">This may take up to 30 seconds on first load</p>
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {data && !loading && filtered.length === 0 && (
        <EmptyState lastUpdated={data.lastUpdated} />
      )}

      {filtered.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((item) =>
            isWeekend && item.weekendAnalysis
              ? <WeekendNewsCard key={item.id} item={item} />
              : <NewsCard key={item.id} item={item} />
          )}
        </div>
      )}
    </div>
  );
}
