import { useGetAnalysisStats } from "@workspace/api-client-react";
import { Skeleton } from "@/components/ui/skeleton";
import { TrendingUp, TrendingDown, Clock, MinusCircle, Calendar, Layers } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from "recharts";
import { cn } from "@/lib/utils";

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  color,
}: {
  label: string;
  value: number | string;
  sub?: string;
  icon: React.FC<{ className?: string }>;
  color?: string;
}) {
  return (
    <div className="rounded-lg border border-border bg-card/60 p-4 flex items-center gap-4">
      <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0", color ?? "bg-primary/10")}>
        <Icon className={cn("w-5 h-5", color ? "" : "text-primary")} />
      </div>
      <div>
        <div className="text-2xl font-bold font-mono text-foreground">{value}</div>
        <div className="text-xs text-muted-foreground">{label}</div>
        {sub && <div className="text-[10px] text-muted-foreground/60 mt-0.5">{sub}</div>}
      </div>
    </div>
  );
}

const SIGNAL_COLORS: Record<string, string> = {
  BUY: "#10b981",
  SELL: "#ef4444",
  WAIT: "#f59e0b",
  "NO SIGNAL": "#6b7280",
};

export default function Stats() {
  const { data: stats, isLoading } = useGetAnalysisStats();

  if (isLoading) {
    return (
      <div className="p-6 max-w-4xl mx-auto space-y-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">Statistics</h1>
          <p className="text-sm text-muted-foreground mt-1">Analysis performance overview.</p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-lg" />)}
        </div>
      </div>
    );
  }

  if (!stats) return null;

  const pieData = [
    { name: "BUY", value: stats.buySignals },
    { name: "SELL", value: stats.sellSignals },
    { name: "WAIT", value: stats.waitSignals },
    { name: "NO SIGNAL", value: stats.noSignals },
  ].filter((d) => d.value > 0);

  const barData = [
    { name: "SOLO", count: stats.soloTotal, fill: "#3b82f6" },
    { name: "OCTOGONE", count: stats.octogoneTotal, fill: "#a855f7" },
  ];

  const buyRate = stats.total > 0 ? Math.round((stats.buySignals / stats.total) * 100) : 0;
  const sellRate = stats.total > 0 ? Math.round((stats.sellSignals / stats.total) * 100) : 0;

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-xl font-bold text-foreground">Statistics</h1>
        <p className="text-sm text-muted-foreground mt-1">Overview of all Belkhayate analyses run.</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <StatCard
          label="Total Analyses"
          value={stats.total}
          icon={Layers}
          color="bg-primary/10"
        />
        <StatCard
          label="Today"
          value={stats.todayCount}
          icon={Calendar}
          color="bg-blue-500/10"
        />
        <StatCard
          label="BUY Signals"
          value={stats.buySignals}
          sub={`${buyRate}% of total`}
          icon={TrendingUp}
          color="bg-emerald-500/10"
        />
        <StatCard
          label="SELL Signals"
          value={stats.sellSignals}
          sub={`${sellRate}% of total`}
          icon={TrendingDown}
          color="bg-red-500/10"
        />
        <StatCard
          label="WAIT"
          value={stats.waitSignals}
          icon={Clock}
          color="bg-amber-500/10"
        />
        <StatCard
          label="NO SIGNAL"
          value={stats.noSignals}
          icon={MinusCircle}
          color="bg-muted/20"
        />
      </div>

      {stats.total === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          No data yet. Run your first analysis on the Live page.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Signal distribution pie */}
          <div className="rounded-lg border border-border bg-card/60 p-4">
            <div className="text-sm font-semibold text-foreground mb-4">Signal Distribution</div>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={70}
                  dataKey="value"
                  strokeWidth={2}
                  stroke="hsl(217 33% 7%)"
                >
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={SIGNAL_COLORS[entry.name] ?? "#6b7280"} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ background: "hsl(222 47% 7%)", border: "1px solid hsl(217 33% 17%)", borderRadius: "6px", fontSize: "12px" }}
                  formatter={(value: number, name: string) => [`${value} (${Math.round(value / stats.total * 100)}%)`, name]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-3 justify-center mt-2">
              {pieData.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-sm" style={{ background: SIGNAL_COLORS[d.name] }} />
                  <span className="text-xs text-muted-foreground">{d.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mode breakdown */}
          <div className="rounded-lg border border-border bg-card/60 p-4">
            <div className="text-sm font-semibold text-foreground mb-4">Analysis Mode</div>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={barData} margin={{ left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(217 33% 17%)" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(215 20% 65%)" }} />
                <YAxis tick={{ fontSize: 11, fill: "hsl(215 20% 65%)" }} />
                <Tooltip
                  contentStyle={{ background: "hsl(222 47% 7%)", border: "1px solid hsl(217 33% 17%)", borderRadius: "6px", fontSize: "12px" }}
                />
                <Bar dataKey="count" name="Analyses" radius={[4, 4, 0, 0]}>
                  {barData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Ratios */}
          <div className="rounded-lg border border-border bg-card/60 p-4 sm:col-span-2">
            <div className="text-sm font-semibold text-foreground mb-4">Signal Ratios</div>
            <div className="space-y-3">
              {[
                { label: "BUY", value: stats.buySignals, color: "bg-emerald-500" },
                { label: "SELL", value: stats.sellSignals, color: "bg-red-500" },
                { label: "WAIT", value: stats.waitSignals, color: "bg-amber-500" },
                { label: "NO SIGNAL", value: stats.noSignals, color: "bg-muted-foreground" },
              ].map(({ label, value, color }) => {
                const pct = stats.total > 0 ? (value / stats.total) * 100 : 0;
                return (
                  <div key={label} className="flex items-center gap-3">
                    <span className="text-xs font-mono text-muted-foreground w-20 shrink-0">{label}</span>
                    <div className="flex-1 h-2 bg-muted/20 rounded-full overflow-hidden">
                      <div
                        className={cn("h-full rounded-full transition-all", color)}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-xs font-mono text-foreground w-8 text-right">{value}</span>
                    <span className="text-xs font-mono text-muted-foreground w-10 text-right">{Math.round(pct)}%</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
