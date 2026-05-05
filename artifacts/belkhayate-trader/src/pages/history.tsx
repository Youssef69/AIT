import { useState } from "react";
import { useListAnalysisHistory, useDeleteAnalysis } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { getListAnalysisHistoryQueryKey } from "@workspace/api-client-react";
import { SignalBadge } from "@/components/signal-badge";
import { AnalysisResultCard } from "@/components/analysis-result-card";
import { Skeleton } from "@/components/ui/skeleton";
import { Trash2, ChevronDown, ChevronUp, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";
import type { AnalysisRecord } from "@workspace/api-zod";

function HistoryRow({ record, onDelete }: { record: AnalysisRecord; onDelete: (id: number) => void }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-border rounded-lg bg-card/40 overflow-hidden">
      <div
        className="flex items-center gap-3 px-4 py-3 cursor-pointer hover:bg-secondary/30 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <SignalBadge signal={record.signal} size="sm" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            {record.asset && (
              <span className="text-sm font-mono font-semibold text-foreground">{record.asset}</span>
            )}
            {record.timeframe && (
              <span className="text-xs font-mono text-muted-foreground border border-border rounded px-1">{record.timeframe}</span>
            )}
            {record.mode && (
              <span className={cn(
                "text-[9px] font-mono font-bold px-1 py-0.5 rounded border",
                record.mode === "OCTOGONE"
                  ? "text-purple-400 bg-purple-500/10 border-purple-500/30"
                  : "text-blue-400 bg-blue-500/10 border-blue-500/30"
              )}>
                {record.mode}
              </span>
            )}
          </div>
          <p className="text-xs text-muted-foreground truncate mt-0.5">{record.synthesis}</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <span className="text-xs font-mono text-muted-foreground hidden sm:block">
            {new Date(record.createdAt).toLocaleDateString()} {new Date(record.createdAt).toLocaleTimeString()}
          </span>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(record.id); }}
            className="p-1.5 rounded-md text-muted-foreground hover:text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          {expanded ? <ChevronUp className="w-3.5 h-3.5 text-muted-foreground" /> : <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />}
        </div>
      </div>

      {expanded && (
        <div className="border-t border-border p-4">
          <AnalysisResultCard
            signal={record.signal}
            asset={record.asset}
            timeframe={record.timeframe}
            energy={{
              state: record.energyState,
              intensity: "",
              divergence: "",
              detail: "",
            }}
            direction={{
              trend: record.directionTrend,
              points: "",
              bands: "",
              springEffect: "",
            }}
            pivots={{
              nearestPivot: record.nearestPivot,
              pivotType: "",
              nextPivot: "",
            }}
            trade={record.entry ? {
              entry: record.entry ?? undefined,
              stopLoss: record.stopLoss ?? undefined,
              tp1: record.tp1 ?? undefined,
              tp2: record.tp2 ?? undefined,
            } : null}
            synthesis={record.synthesis}
            mode={record.mode ?? undefined}
            analyzedAt={record.createdAt}
            showRaw
            rawAnalysis={record.rawAnalysis}
          />
        </div>
      )}
    </div>
  );
}

export default function History() {
  const { data: records, isLoading } = useListAnalysisHistory();
  const { mutateAsync: deleteAnalysis } = useDeleteAnalysis();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const { toast } = useToast();

  const handleDelete = async (id: number) => {
    try {
      await deleteAnalysis({ id });
      await queryClient.invalidateQueries({ queryKey: getListAnalysisHistoryQueryKey() });
      toast({ title: "Deleted", description: "Analysis record deleted." });
    } catch {
      toast({ title: "Error", description: "Failed to delete.", variant: "destructive" });
    }
  };

  const filtered = (records ?? []).filter((r) => {
    const q = search.toLowerCase();
    return (
      r.signal.toLowerCase().includes(q) ||
      (r.asset ?? "").toLowerCase().includes(q) ||
      r.synthesis.toLowerCase().includes(q) ||
      (r.mode ?? "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Analysis History</h1>
        <p className="text-sm text-muted-foreground mt-1">
          All past Belkhayate analyses — click a row to expand details.
        </p>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by signal, asset…"
          className="pl-9 bg-card/40"
        />
      </div>

      {/* Stats bar */}
      {records && records.length > 0 && (
        <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
          <span>{filtered.length} / {records.length} analyses</span>
          <span className="text-emerald-400">{records.filter(r => r.signal === "BUY").length} BUY</span>
          <span className="text-red-400">{records.filter(r => r.signal === "SELL").length} SELL</span>
          <span className="text-amber-400">{records.filter(r => r.signal === "WAIT").length} WAIT</span>
        </div>
      )}

      {/* Records list */}
      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-14 rounded-lg" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          {search ? "No analyses match your search." : "No analyses yet. Run your first analysis on the Live page."}
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((record) => (
            <HistoryRow key={record.id} record={record} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
