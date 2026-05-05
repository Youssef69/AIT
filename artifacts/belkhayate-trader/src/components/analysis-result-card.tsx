import { SignalBadge } from "./signal-badge";
import { cn } from "@/lib/utils";
import { TrendingUp, Zap, MapPin, Target, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface EnergyAnalysis {
  state: string;
  intensity: string;
  divergence: string;
  detail: string;
}

interface DirectionAnalysis {
  trend: string;
  points: string;
  bands: string;
  springEffect: string;
}

interface PivotsAnalysis {
  currentPrice?: string | null;
  nearestPivot: string;
  pivotType: string;
  nextPivot: string;
}

interface TradeDetails {
  entry?: string;
  stopLoss?: string;
  tp1?: string;
  tp2?: string;
}

interface AnalysisResultCardProps {
  signal: string;
  asset?: string | null;
  timeframe?: string | null;
  energy?: EnergyAnalysis;
  direction?: DirectionAnalysis;
  pivots?: PivotsAnalysis;
  trade?: TradeDetails | null;
  missingConditions?: string;
  synthesis: string;
  mode?: string;
  analyzedAt?: string;
  className?: string;
  showRaw?: boolean;
  rawAnalysis?: string;
}

function InfoRow({ label, value, mono = false }: { label: string; value?: string | null; mono?: boolean }) {
  if (!value) return null;
  return (
    <div className="flex items-start justify-between gap-4 py-1">
      <span className="text-muted-foreground text-xs shrink-0">{label}</span>
      <span className={cn("text-xs text-right", mono ? "font-mono text-foreground" : "text-foreground/90")}>{value}</span>
    </div>
  );
}

function Section({ title, icon: Icon, children }: { title: string; icon: React.FC<{ className?: string }>; children: React.ReactNode }) {
  return (
    <div className="rounded-md border border-border bg-background/50 p-3 space-y-1">
      <div className="flex items-center gap-1.5 mb-2">
        <Icon className="w-3.5 h-3.5 text-primary" />
        <span className="text-xs font-semibold text-foreground uppercase tracking-wider">{title}</span>
      </div>
      {children}
    </div>
  );
}

export function AnalysisResultCard({
  signal,
  asset,
  timeframe,
  energy,
  direction,
  pivots,
  trade,
  missingConditions,
  synthesis,
  mode,
  analyzedAt,
  className,
  showRaw = false,
  rawAnalysis,
}: AnalysisResultCardProps) {
  const [rawOpen, setRawOpen] = useState(false);

  return (
    <div className={cn("rounded-lg border border-border bg-card/60 backdrop-blur-sm space-y-4 p-4", className)}>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <SignalBadge signal={signal} size="lg" />
          {asset && (
            <span className="text-sm font-mono font-semibold text-foreground">{asset}</span>
          )}
          {timeframe && (
            <span className="text-xs font-mono text-muted-foreground border border-border rounded px-1.5 py-0.5">{timeframe}</span>
          )}
        </div>
        <div className="flex items-center gap-2">
          {mode && (
            <span className={cn(
              "text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border",
              mode === "OCTOGONE" ? "text-purple-400 bg-purple-500/10 border-purple-500/30" : "text-blue-400 bg-blue-500/10 border-blue-500/30"
            )}>
              {mode}
            </span>
          )}
          {analyzedAt && (
            <span className="text-xs text-muted-foreground font-mono">
              {new Date(analyzedAt).toLocaleTimeString()}
            </span>
          )}
        </div>
      </div>

      {/* Synthesis */}
      <p className="text-sm text-foreground/80 leading-relaxed border-l-2 border-primary/30 pl-3 bg-primary/5 rounded-r-md py-2">
        {synthesis}
      </p>

      {/* Three indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {energy && (
          <Section title="Energy" icon={Zap}>
            <InfoRow label="State" value={energy.state} />
            <InfoRow label="Intensity" value={energy.intensity} />
            <InfoRow label="Divergence" value={energy.divergence} />
            {energy.detail && (
              <p className="text-[11px] text-muted-foreground mt-1 leading-snug">{energy.detail}</p>
            )}
          </Section>
        )}

        {direction && (
          <Section title="Direction" icon={TrendingUp}>
            <InfoRow label="Trend" value={direction.trend} />
            <InfoRow label="Dots" value={direction.points} />
            <InfoRow label="Bands" value={direction.bands} />
            <InfoRow label="Spring" value={direction.springEffect} />
          </Section>
        )}

        {pivots && (
          <Section title="Pivots" icon={MapPin}>
            {pivots.currentPrice && <InfoRow label="Price" value={pivots.currentPrice} mono />}
            <InfoRow label="Nearest" value={pivots.nearestPivot} mono />
            <InfoRow label="Type" value={pivots.pivotType} />
            <InfoRow label="Next" value={pivots.nextPivot} mono />
          </Section>
        )}
      </div>

      {/* Trade plan */}
      {trade && (trade.entry || trade.tp1) && (
        <Section title="Trade Plan" icon={Target}>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {trade.entry && (
              <div className="rounded-md bg-primary/10 border border-primary/20 p-2 text-center">
                <div className="text-[9px] text-muted-foreground uppercase mb-1">Entry</div>
                <div className="text-xs font-mono font-bold text-primary">{trade.entry}</div>
              </div>
            )}
            {trade.stopLoss && (
              <div className="rounded-md bg-red-500/10 border border-red-500/20 p-2 text-center">
                <div className="text-[9px] text-muted-foreground uppercase mb-1">Stop</div>
                <div className="text-xs font-mono font-bold text-red-400">{trade.stopLoss}</div>
              </div>
            )}
            {trade.tp1 && (
              <div className="rounded-md bg-emerald-500/10 border border-emerald-500/20 p-2 text-center">
                <div className="text-[9px] text-muted-foreground uppercase mb-1">TP1</div>
                <div className="text-xs font-mono font-bold text-emerald-400">{trade.tp1}</div>
              </div>
            )}
            {trade.tp2 && (
              <div className="rounded-md bg-emerald-500/10 border border-emerald-500/20 p-2 text-center">
                <div className="text-[9px] text-muted-foreground uppercase mb-1">TP2</div>
                <div className="text-xs font-mono font-bold text-emerald-400">{trade.tp2}</div>
              </div>
            )}
          </div>
        </Section>
      )}

      {/* Missing conditions */}
      {missingConditions && missingConditions !== "NONE" && (
        <div className="text-xs text-amber-400 bg-amber-500/10 border border-amber-500/20 rounded-md px-3 py-2">
          <span className="font-semibold">Missing: </span>{missingConditions}
        </div>
      )}

      {/* Raw analysis toggle */}
      {showRaw && rawAnalysis && (
        <div>
          <button
            onClick={() => setRawOpen(!rawOpen)}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            {rawOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
            Raw AI Response
          </button>
          {rawOpen && (
            <pre className="mt-2 text-[10px] font-mono bg-background border border-border rounded-md p-3 overflow-x-auto whitespace-pre-wrap text-muted-foreground">
              {rawAnalysis}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}
