import { useState, useRef, useCallback } from "react";
import { Upload, Loader2, AlertCircle, LayoutGrid, Square, X, RefreshCw, Monitor } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SignalBadge } from "@/components/signal-badge";
import { AnalysisResultCard } from "@/components/analysis-result-card";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

type Mode = "SOLO" | "OCTOGONE";

const MARKETS_A = ["DX", "BTC", "ZN", "6J"];
const MARKETS_B = ["ES", "CL", "GC", "HG"];

interface SoloResult {
  signal: string;
  asset?: string | null;
  timeframe?: string | null;
  energy: { state: string; intensity: string; divergence: string; detail: string };
  direction: { trend: string; points: string; bands: string; springEffect: string };
  pivots: { currentPrice?: string | null; nearestPivot: string; pivotType: string; nextPivot: string };
  trade?: { entry?: string; stopLoss?: string; tp1?: string; tp2?: string } | null;
  missingConditions?: string;
  synthesis: string;
  rawAnalysis: string;
  analyzedAt: string;
  mode: string;
}

interface OctogoneMarket {
  valid: boolean;
  local_signal: string;
  i1: string;
  i2: string;
  i3: string;
  energy?: { state: string; intensity: string; divergence: string };
  direction?: { trend: string; points: string };
  pivots?: { nearest_pivot: string; type: string };
}

interface OctogoneResult {
  regime_macro: string;
  head_of_market: string;
  markets: Record<string, OctogoneMarket>;
  trade_final: {
    decision: string;
    asset?: string;
    logic?: string;
    entry?: string;
    stopLoss?: string;
    tp1?: string;
    tp2?: string;
    confidence?: number;
  };
}

async function captureScreenToBase64(): Promise<string> {
  const stream = await navigator.mediaDevices.getDisplayMedia({
    video: { displaySurface: "browser" } as MediaTrackConstraints,
    audio: false,
  });

  return new Promise((resolve, reject) => {
    const video = document.createElement("video");
    video.srcObject = stream;
    video.muted = true;

    video.onloadeddata = () => {
      video.play().then(() => {
        requestAnimationFrame(() => {
          const canvas = document.createElement("canvas");
          canvas.width = video.videoWidth || 1920;
          canvas.height = video.videoHeight || 1080;
          const ctx = canvas.getContext("2d");
          if (!ctx) {
            stream.getTracks().forEach((t) => t.stop());
            reject(new Error("Canvas context unavailable"));
            return;
          }
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          stream.getTracks().forEach((t) => t.stop());
          const dataUrl = canvas.toDataURL("image/png");
          const base64 = dataUrl.split(",")[1];
          if (base64) resolve(base64);
          else reject(new Error("Failed to encode screenshot"));
        });
      }).catch((err) => {
        stream.getTracks().forEach((t) => t.stop());
        reject(err);
      });
    };

    video.onerror = () => {
      stream.getTracks().forEach((t) => t.stop());
      reject(new Error("Video stream error"));
    };
  });
}

function DropZone({
  label,
  image,
  onImage,
  onClear,
}: {
  label: string;
  image: string | null;
  onImage: (base64: string) => void;
  onClear: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [capturing, setCapturing] = useState(false);

  const handleFile = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      const base64 = result.split(",")[1];
      if (base64) onImage(base64);
    };
    reader.readAsDataURL(file);
  }, [onImage]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) handleFile(file);
  }, [handleFile]);

  const handleShareScreen = useCallback(async () => {
    setCapturing(true);
    try {
      const base64 = await captureScreenToBase64();
      onImage(base64);
    } catch (err: unknown) {
      if (err instanceof Error && err.name !== "NotAllowedError") {
        console.error("Screen capture failed:", err.message);
      }
    } finally {
      setCapturing(false);
    }
  }, [onImage]);

  return (
    <div className="space-y-2">
      <div className="text-xs font-mono font-semibold text-muted-foreground uppercase">{label}</div>
      {image ? (
        <div className="relative group rounded-lg overflow-hidden border border-border">
          <img
            src={`data:image/png;base64,${image}`}
            alt="Chart"
            className="w-full object-contain max-h-64"
          />
          <button
            onClick={onClear}
            className="absolute top-2 right-2 p-1 rounded-md bg-background/80 border border-border opacity-0 group-hover:opacity-100 transition-opacity hover:bg-destructive/20"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          {/* Share Screen button */}
          <button
            onClick={handleShareScreen}
            disabled={capturing}
            className={cn(
              "w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-primary/40 bg-primary/5 text-primary text-sm font-medium transition-colors",
              capturing
                ? "opacity-60 cursor-wait"
                : "hover:border-primary/70 hover:bg-primary/10 cursor-pointer"
            )}
          >
            {capturing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Selecting screen…
              </>
            ) : (
              <>
                <Monitor className="w-4 h-4" />
                Share TradingView Screen
              </>
            )}
          </button>

          {/* Divider */}
          <div className="flex items-center gap-2">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground/50 uppercase font-mono">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Upload zone */}
          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => inputRef.current?.click()}
            className="border-2 border-dashed border-border rounded-lg p-6 flex flex-col items-center justify-center gap-2 cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-colors"
          >
            <Upload className="w-6 h-6 text-muted-foreground" />
            <div className="text-sm text-muted-foreground text-center">
              <span className="text-primary">Click to upload</span> or drag &amp; drop
            </div>
            <div className="text-xs text-muted-foreground/60">PNG, JPG, WebP</div>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFile(file);
                e.target.value = "";
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}

function MarketBadge({ ticker, data }: { ticker: string; data: OctogoneMarket | undefined }) {
  if (!data || !data.valid) {
    return (
      <div className="rounded-md border border-border bg-background/30 p-2 opacity-40">
        <div className="text-[10px] font-mono font-bold text-muted-foreground text-center">{ticker}</div>
        <div className="text-[9px] text-center text-muted-foreground mt-0.5">N/A</div>
      </div>
    );
  }

  const signalColors: Record<string, string> = {
    BUY: "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    SELL: "text-red-400 bg-red-500/10 border-red-500/30",
    WAIT: "text-amber-400 bg-amber-500/10 border-amber-500/30",
    NO_SIGNAL: "text-muted-foreground bg-muted/10 border-muted/30",
  };

  const colorClass = signalColors[data.local_signal] ?? signalColors.NO_SIGNAL;

  return (
    <div className={cn("rounded-md border p-2", colorClass)}>
      <div className="text-[10px] font-mono font-bold text-center">{ticker}</div>
      <div className="text-[9px] font-mono text-center mt-0.5 opacity-80">{data.local_signal}</div>
      <div className="text-[8px] text-center mt-0.5 opacity-60">{data.i1?.replace("_", " ")}</div>
    </div>
  );
}

export default function Live() {
  const [mode, setMode] = useState<Mode>("SOLO");
  const [image1, setImage1] = useState<string | null>(null);
  const [image2, setImage2] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [soloResult, setSoloResult] = useState<SoloResult | null>(null);
  const [octogoneResult, setOctogoneResult] = useState<OctogoneResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSoloAnalyze = async () => {
    if (!image1) return;
    setLoading(true);
    setError(null);
    setSoloResult(null);

    try {
      const res = await fetch("/api/analysis/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ imageBase64: image1, mode: "SOLO" }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Server error" }));
        throw new Error(err.error || `HTTP ${res.status}`);
      }

      const data: SoloResult = await res.json();
      setSoloResult(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Analysis failed";
      setError(msg);
      toast({ title: "Analysis Error", description: msg, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleOctogoneAnalyze = async () => {
    if (!image1 || !image2) return;
    setLoading(true);
    setError(null);
    setOctogoneResult(null);

    try {
      const res = await fetch("/api/analysis/octogone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          frame1: image1,
          frame2: image2,
          marketsA: MARKETS_A,
          marketsB: MARKETS_B,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({ error: "Server error" }));
        throw new Error(err.error || `HTTP ${res.status}`);
      }

      const data: OctogoneResult = await res.json();
      setOctogoneResult(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Analysis failed";
      setError(msg);
      toast({ title: "Analysis Error", description: msg, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const canAnalyze = mode === "SOLO" ? !!image1 : !!image1 && !!image2;

  const reset = () => {
    setImage1(null);
    setImage2(null);
    setSoloResult(null);
    setOctogoneResult(null);
    setError(null);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-xl font-bold text-foreground">Live Analysis</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Share your TradingView screen or upload a chart screenshot with the 3 Belkhayate indicators installed.
        </p>
      </div>

      {/* Mode switcher */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => { setMode("SOLO"); reset(); }}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors",
            mode === "SOLO"
              ? "bg-primary/10 border-primary/30 text-primary"
              : "border-border text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
          )}
        >
          <Square className="w-3.5 h-3.5" />
          SOLO
        </button>
        <button
          onClick={() => { setMode("OCTOGONE"); reset(); }}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors",
            mode === "OCTOGONE"
              ? "bg-purple-500/10 border-purple-500/30 text-purple-400"
              : "border-border text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
          )}
        >
          <LayoutGrid className="w-3.5 h-3.5" />
          OCTOGONE
          <span className="text-[9px] font-mono border border-current/30 rounded px-1">8 markets</span>
        </button>
      </div>

      {/* Mode description */}
      {mode === "OCTOGONE" && (
        <div className="rounded-lg border border-purple-500/20 bg-purple-500/5 p-4 space-y-2">
          <p className="text-sm text-purple-300/80">
            <span className="font-semibold text-purple-300">Octogone mode</span> — Inter-market analysis across 8 correlated assets using the Belkhayate method.
          </p>
          <div className="flex flex-wrap gap-4 text-xs font-mono">
            <div>
              <span className="text-muted-foreground">Screen A: </span>
              {MARKETS_A.map(m => <span key={m} className="ml-1 text-purple-300">{m}</span>)}
            </div>
            <div>
              <span className="text-muted-foreground">Screen B: </span>
              {MARKETS_B.map(m => <span key={m} className="ml-1 text-purple-300">{m}</span>)}
            </div>
          </div>
          <p className="text-xs text-purple-300/50">
            Share your screen twice — once for Screen A markets, once for Screen B markets.
          </p>
        </div>
      )}

      {/* Upload / capture area */}
      <div className={cn("grid gap-4", mode === "OCTOGONE" ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 max-w-xl")}>
        <DropZone
          label={mode === "OCTOGONE" ? "Screen A — DX, BTC, ZN, 6J" : "Chart Screenshot"}
          image={image1}
          onImage={setImage1}
          onClear={() => setImage1(null)}
        />
        {mode === "OCTOGONE" && (
          <DropZone
            label="Screen B — ES, CL, GC, HG"
            image={image2}
            onImage={setImage2}
            onClear={() => setImage2(null)}
          />
        )}
      </div>

      {/* Action buttons */}
      <div className="flex items-center gap-3">
        <Button
          onClick={mode === "SOLO" ? handleSoloAnalyze : handleOctogoneAnalyze}
          disabled={!canAnalyze || loading}
          className={cn(
            "gap-2",
            mode === "OCTOGONE" && !loading && canAnalyze
              ? "bg-purple-600 hover:bg-purple-700 text-white border-purple-500"
              : ""
          )}
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Analyzing…
            </>
          ) : (
            <>
              Analyze
              {mode === "OCTOGONE" && " 8 Markets"}
            </>
          )}
        </Button>
        {(soloResult || octogoneResult || error) && (
          <Button variant="outline" onClick={reset} className="gap-2">
            <RefreshCw className="w-3.5 h-3.5" />
            Reset
          </Button>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-2 text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg p-4">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* SOLO result */}
      {soloResult && (
        <AnalysisResultCard
          signal={soloResult.signal}
          asset={soloResult.asset}
          timeframe={soloResult.timeframe}
          energy={soloResult.energy}
          direction={soloResult.direction}
          pivots={soloResult.pivots}
          trade={soloResult.trade}
          missingConditions={soloResult.missingConditions}
          synthesis={soloResult.synthesis}
          mode="SOLO"
          analyzedAt={soloResult.analyzedAt}
          showRaw
          rawAnalysis={soloResult.rawAnalysis}
        />
      )}

      {/* OCTOGONE result */}
      {octogoneResult && (
        <div className="space-y-4">
          {/* Summary card */}
          <div className="rounded-lg border border-purple-500/20 bg-purple-500/5 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <SignalBadge signal={octogoneResult.trade_final?.decision || "NO_TRADE"} size="lg" />
                {octogoneResult.trade_final?.asset && (
                  <span className="text-sm font-mono font-semibold text-foreground">{octogoneResult.trade_final.asset}</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-muted-foreground">Regime:</span>
                <span className="text-xs font-mono font-bold text-purple-300">
                  {octogoneResult.regime_macro?.replace(/_/g, " ")}
                </span>
              </div>
            </div>
            {octogoneResult.trade_final?.logic && (
              <p className="text-sm text-foreground/80 leading-relaxed border-l-2 border-purple-400/30 pl-3">
                {octogoneResult.trade_final.logic}
              </p>
            )}
            {(octogoneResult.trade_final?.entry || octogoneResult.trade_final?.tp1) && (
              <div className="grid grid-cols-4 gap-2">
                {octogoneResult.trade_final.entry && (
                  <div className="rounded-md bg-primary/10 border border-primary/20 p-2 text-center">
                    <div className="text-[9px] text-muted-foreground uppercase mb-1">Entry</div>
                    <div className="text-xs font-mono font-bold text-primary">{octogoneResult.trade_final.entry}</div>
                  </div>
                )}
                {octogoneResult.trade_final.stopLoss && (
                  <div className="rounded-md bg-red-500/10 border border-red-500/20 p-2 text-center">
                    <div className="text-[9px] text-muted-foreground uppercase mb-1">Stop</div>
                    <div className="text-xs font-mono font-bold text-red-400">{octogoneResult.trade_final.stopLoss}</div>
                  </div>
                )}
                {octogoneResult.trade_final.tp1 && (
                  <div className="rounded-md bg-emerald-500/10 border border-emerald-500/20 p-2 text-center">
                    <div className="text-[9px] text-muted-foreground uppercase mb-1">TP1</div>
                    <div className="text-xs font-mono font-bold text-emerald-400">{octogoneResult.trade_final.tp1}</div>
                  </div>
                )}
                {octogoneResult.trade_final.tp2 && (
                  <div className="rounded-md bg-emerald-500/10 border border-emerald-500/20 p-2 text-center">
                    <div className="text-[9px] text-muted-foreground uppercase mb-1">TP2</div>
                    <div className="text-xs font-mono font-bold text-emerald-400">{octogoneResult.trade_final.tp2}</div>
                  </div>
                )}
              </div>
            )}
            {octogoneResult.trade_final?.confidence !== undefined && (
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Confidence:</span>
                <div className="flex-1 h-1.5 bg-muted/30 rounded-full overflow-hidden max-w-40">
                  <div
                    className="h-full bg-purple-400 rounded-full"
                    style={{ width: `${(octogoneResult.trade_final.confidence ?? 0) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-mono text-purple-300">
                  {Math.round((octogoneResult.trade_final.confidence ?? 0) * 100)}%
                </span>
              </div>
            )}
          </div>

          {/* Markets grid */}
          <div>
            <div className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-2">
              Market Breakdown
              <span className="ml-2 text-muted-foreground/50">Leader: {octogoneResult.head_of_market}</span>
            </div>
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {["ZN", "DX", "ES", "BTC", "CL", "GC", "HG", "6J"].map((ticker) => (
                <MarketBadge
                  key={ticker}
                  ticker={ticker}
                  data={octogoneResult.markets?.[ticker]}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
