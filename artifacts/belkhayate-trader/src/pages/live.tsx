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

interface OctogoneBlock {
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

interface OctogoneResult extends OctogoneBlock {
  breakdown1m: OctogoneBlock | null;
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
  sublabel,
  image,
  onImage,
  onClear,
  accentColor = "primary",
}: {
  label: string;
  sublabel?: string;
  image: string | null;
  onImage: (base64: string) => void;
  onClear: () => void;
  accentColor?: "primary" | "purple" | "cyan";
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [capturing, setCapturing] = useState(false);

  const accent = {
    primary: { border: "border-primary/40 hover:border-primary/70", bg: "bg-primary/5 hover:bg-primary/10", text: "text-primary" },
    purple:  { border: "border-purple-500/40 hover:border-purple-500/70", bg: "bg-purple-500/5 hover:bg-purple-500/10", text: "text-purple-400" },
    cyan:    { border: "border-cyan-500/40 hover:border-cyan-500/70", bg: "bg-cyan-500/5 hover:bg-cyan-500/10", text: "text-cyan-400" },
  }[accentColor];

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
      <div className="flex items-center gap-2">
        <span className="text-xs font-mono font-bold text-muted-foreground uppercase">{label}</span>
        {sublabel && (
          <span className={cn("text-[9px] font-mono font-bold px-1.5 py-0.5 rounded border border-current/20", accent.text)}>
            {sublabel}
          </span>
        )}
      </div>

      {image ? (
        <div className="relative group rounded-lg overflow-hidden border border-border">
          <img
            src={`data:image/png;base64,${image}`}
            alt="Chart"
            className="w-full object-contain max-h-48"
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
          <button
            onClick={handleShareScreen}
            disabled={capturing}
            className={cn(
              "w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border-2 text-sm font-medium transition-colors",
              accent.border, accent.bg, accent.text,
              capturing ? "opacity-60 cursor-wait" : "cursor-pointer"
            )}
          >
            {capturing ? (
              <><Loader2 className="w-4 h-4 animate-spin" />Selecting screen…</>
            ) : (
              <><Monitor className="w-4 h-4" />Share TradingView Screen</>
            )}
          </button>

          <div className="flex items-center gap-2">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground/50 uppercase font-mono">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={() => inputRef.current?.click()}
            className={cn(
              "border-2 border-dashed border-border rounded-lg p-4 flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors hover:border-primary/50 hover:bg-primary/5"
            )}
          >
            <Upload className="w-5 h-5 text-muted-foreground" />
            <div className="text-xs text-muted-foreground text-center">
              <span className="text-primary">Click to upload</span> or drag &amp; drop
            </div>
            <div className="text-[10px] text-muted-foreground/60">PNG, JPG, WebP</div>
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
    BUY:       "text-emerald-400 bg-emerald-500/10 border-emerald-500/30",
    SELL:      "text-red-400 bg-red-500/10 border-red-500/30",
    WAIT:      "text-amber-400 bg-amber-500/10 border-amber-500/30",
    NO_SIGNAL: "text-muted-foreground bg-muted/10 border-muted/30",
  };
  const colorClass = signalColors[data.local_signal] ?? signalColors.NO_SIGNAL!;

  return (
    <div className={cn("rounded-md border p-2", colorClass)}>
      <div className="text-[10px] font-mono font-bold text-center">{ticker}</div>
      <div className="text-[9px] font-mono text-center mt-0.5 opacity-80">{data.local_signal}</div>
      <div className="text-[8px] text-center mt-0.5 opacity-60">{data.i1?.replace("_", " ")}</div>
    </div>
  );
}

function OctogoneSummaryCard({ result, label, accent }: {
  result: OctogoneBlock;
  label: string;
  accent: "purple" | "cyan";
}) {
  const color = accent === "purple"
    ? { border: "border-purple-500/20", bg: "bg-purple-500/5", text: "text-purple-300", muted: "text-purple-300/50", bar: "bg-purple-400", divider: "border-purple-400/30" }
    : { border: "border-cyan-500/20", bg: "bg-cyan-500/5", text: "text-cyan-300", muted: "text-cyan-300/50", bar: "bg-cyan-400", divider: "border-cyan-400/30" };

  return (
    <div className={cn("rounded-lg border p-4 space-y-3", color.border, color.bg)}>
      <div className="flex items-center justify-between mb-1">
        <span className={cn("text-xs font-mono font-bold uppercase tracking-wider", color.text)}>{label}</span>
        <span className={cn("text-xs font-mono", color.muted)}>
          Regime: <span className={cn("font-bold", color.text)}>{result.regime_macro?.replace(/_/g, " ")}</span>
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <SignalBadge signal={result.trade_final?.decision || "NO_TRADE"} size="lg" />
          {result.trade_final?.asset && (
            <span className="text-sm font-mono font-semibold text-foreground">{result.trade_final.asset}</span>
          )}
        </div>
        {result.head_of_market && (
          <span className={cn("text-xs font-mono", color.muted)}>Leader: <span className={color.text}>{result.head_of_market}</span></span>
        )}
      </div>

      {result.trade_final?.logic && (
        <p className={cn("text-sm text-foreground/80 leading-relaxed border-l-2 pl-3", color.divider)}>
          {result.trade_final.logic}
        </p>
      )}

      {(result.trade_final?.entry || result.trade_final?.tp1) && (
        <div className="grid grid-cols-4 gap-2">
          {result.trade_final.entry && (
            <div className="rounded-md bg-primary/10 border border-primary/20 p-2 text-center">
              <div className="text-[9px] text-muted-foreground uppercase mb-1">Entry</div>
              <div className="text-xs font-mono font-bold text-primary">{result.trade_final.entry}</div>
            </div>
          )}
          {result.trade_final.stopLoss && (
            <div className="rounded-md bg-red-500/10 border border-red-500/20 p-2 text-center">
              <div className="text-[9px] text-muted-foreground uppercase mb-1">Stop</div>
              <div className="text-xs font-mono font-bold text-red-400">{result.trade_final.stopLoss}</div>
            </div>
          )}
          {result.trade_final.tp1 && (
            <div className="rounded-md bg-emerald-500/10 border border-emerald-500/20 p-2 text-center">
              <div className="text-[9px] text-muted-foreground uppercase mb-1">TP1</div>
              <div className="text-xs font-mono font-bold text-emerald-400">{result.trade_final.tp1}</div>
            </div>
          )}
          {result.trade_final.tp2 && (
            <div className="rounded-md bg-emerald-500/10 border border-emerald-500/20 p-2 text-center">
              <div className="text-[9px] text-muted-foreground uppercase mb-1">TP2</div>
              <div className="text-xs font-mono font-bold text-emerald-400">{result.trade_final.tp2}</div>
            </div>
          )}
        </div>
      )}

      {result.trade_final?.confidence !== undefined && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">Confidence:</span>
          <div className="flex-1 h-1.5 bg-muted/30 rounded-full overflow-hidden max-w-40">
            <div
              className={cn("h-full rounded-full", color.bar)}
              style={{ width: `${(result.trade_final.confidence ?? 0) * 100}%` }}
            />
          </div>
          <span className={cn("text-xs font-mono", color.text)}>
            {Math.round((result.trade_final.confidence ?? 0) * 100)}%
          </span>
        </div>
      )}

      <div>
        <div className={cn("text-xs font-mono uppercase tracking-wider mb-2", color.muted)}>
          Market Breakdown
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {["ZN", "DX", "ES", "BTC", "CL", "GC", "HG", "6J"].map((ticker) => (
            <MarketBadge key={ticker} ticker={ticker} data={result.markets?.[ticker]} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Live() {
  const [mode, setMode] = useState<Mode>("SOLO");

  // SOLO
  const [image1, setImage1] = useState<string | null>(null);

  // OCTOGONE: A (15m), A1 (1m), B (15m), B1 (1m)
  const [imgA, setImgA]   = useState<string | null>(null);
  const [imgA1, setImgA1] = useState<string | null>(null);
  const [imgB, setImgB]   = useState<string | null>(null);
  const [imgB1, setImgB1] = useState<string | null>(null);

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
    if (!imgA || !imgB) return;
    setLoading(true);
    setError(null);
    setOctogoneResult(null);

    try {
      const body: Record<string, unknown> = {
        frame1: imgA,
        frame2: imgB,
        marketsA: MARKETS_A,
        marketsB: MARKETS_B,
      };
      if (imgA1 && imgB1) {
        body.frame3 = imgA1;
        body.frame4 = imgB1;
      }

      const res = await fetch("/api/analysis/octogone", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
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

  const reset = () => {
    setImage1(null);
    setImgA(null); setImgA1(null); setImgB(null); setImgB1(null);
    setSoloResult(null);
    setOctogoneResult(null);
    setError(null);
  };

  const canAnalyzeOct = !!imgA && !!imgB;
  const has1mScreens = !!imgA1 && !!imgB1;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6">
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

      {/* OCTOGONE description */}
      {mode === "OCTOGONE" && (
        <div className="rounded-lg border border-purple-500/20 bg-purple-500/5 p-4 space-y-2">
          <p className="text-sm text-purple-300/80">
            <span className="font-semibold text-purple-300">Octogone mode</span> — Inter-market analysis across 8 correlated assets.
            Upload A + B for 15-min analysis, add A1 + B1 for an additional 1-min breakdown.
          </p>
          <div className="grid grid-cols-2 gap-3 text-xs font-mono">
            <div className="space-y-1">
              <div className="text-purple-300/60 uppercase tracking-wider text-[9px]">15-minute screens</div>
              <div><span className="text-muted-foreground">Screen A: </span>{MARKETS_A.map(m => <span key={m} className="ml-1 text-purple-300">{m}</span>)}</div>
              <div><span className="text-muted-foreground">Screen B: </span>{MARKETS_B.map(m => <span key={m} className="ml-1 text-purple-300">{m}</span>)}</div>
            </div>
            <div className="space-y-1">
              <div className="text-cyan-300/60 uppercase tracking-wider text-[9px]">1-minute screens (optional)</div>
              <div><span className="text-muted-foreground">Screen A1: </span>{MARKETS_A.map(m => <span key={m} className="ml-1 text-cyan-300">{m}</span>)}</div>
              <div><span className="text-muted-foreground">Screen B1: </span>{MARKETS_B.map(m => <span key={m} className="ml-1 text-cyan-300">{m}</span>)}</div>
            </div>
          </div>
        </div>
      )}

      {/* Upload / capture area */}
      {mode === "SOLO" ? (
        <div className="max-w-xl">
          <DropZone
            label="Chart Screenshot"
            image={image1}
            onImage={setImage1}
            onClear={() => setImage1(null)}
            accentColor="primary"
          />
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Left column: A + A1 */}
          <div className="space-y-4">
            <DropZone
              label="Screen A"
              sublabel="15 MIN — DX, BTC, ZN, 6J"
              image={imgA}
              onImage={setImgA}
              onClear={() => setImgA(null)}
              accentColor="purple"
            />
            <DropZone
              label="Screen A1"
              sublabel="1 MIN — DX, BTC, ZN, 6J"
              image={imgA1}
              onImage={setImgA1}
              onClear={() => setImgA1(null)}
              accentColor="cyan"
            />
          </div>

          {/* Right column: B + B1 */}
          <div className="space-y-4">
            <DropZone
              label="Screen B"
              sublabel="15 MIN — ES, CL, GC, HG"
              image={imgB}
              onImage={setImgB}
              onClear={() => setImgB(null)}
              accentColor="purple"
            />
            <DropZone
              label="Screen B1"
              sublabel="1 MIN — ES, CL, GC, HG"
              image={imgB1}
              onImage={setImgB1}
              onClear={() => setImgB1(null)}
              accentColor="cyan"
            />
          </div>
        </div>
      )}

      {/* 1-min status indicator */}
      {mode === "OCTOGONE" && (imgA1 || imgB1) && !has1mScreens && (
        <div className="flex items-center gap-2 text-xs font-mono text-amber-400/70">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-400/50" />
          Add both A1 and B1 to enable 1-min breakdown analysis
        </div>
      )}
      {mode === "OCTOGONE" && has1mScreens && (
        <div className="flex items-center gap-2 text-xs font-mono text-cyan-400/70">
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
          1-min breakdown will be analyzed alongside the 15-min result
        </div>
      )}

      {/* Action buttons */}
      <div className="flex items-center gap-3">
        <Button
          onClick={mode === "SOLO" ? handleSoloAnalyze : handleOctogoneAnalyze}
          disabled={mode === "SOLO" ? !image1 || loading : !canAnalyzeOct || loading}
          className={cn(
            "gap-2",
            mode === "OCTOGONE" && !loading && canAnalyzeOct
              ? "bg-purple-600 hover:bg-purple-700 text-white border-purple-500"
              : ""
          )}
        >
          {loading ? (
            <><Loader2 className="w-4 h-4 animate-spin" />Analyzing…</>
          ) : (
            <>
              Analyze
              {mode === "OCTOGONE" && " 8 Markets"}
              {mode === "OCTOGONE" && has1mScreens && " + 1m"}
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

      {/* OCTOGONE results */}
      {octogoneResult && (
        <div className="space-y-4">
          {/* 15-min result */}
          <OctogoneSummaryCard
            result={octogoneResult}
            label="15-min — Inter-market Analysis"
            accent="purple"
          />

          {/* 1-min breakdown (if available) */}
          {octogoneResult.breakdown1m && (
            <OctogoneSummaryCard
              result={octogoneResult.breakdown1m}
              label="1-min — Market Breakdown"
              accent="cyan"
            />
          )}
        </div>
      )}
    </div>
  );
}
