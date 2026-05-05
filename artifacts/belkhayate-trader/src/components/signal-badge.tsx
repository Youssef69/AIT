import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown, Clock, MinusCircle } from "lucide-react";

interface SignalBadgeProps {
  signal: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIGNAL_CONFIG: Record<string, { label: string; color: string; bg: string; border: string; Icon: React.FC<{ className?: string }> }> = {
  BUY: {
    label: "BUY",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/30",
    Icon: TrendingUp,
  },
  SELL: {
    label: "SELL",
    color: "text-red-400",
    bg: "bg-red-500/10",
    border: "border-red-500/30",
    Icon: TrendingDown,
  },
  WAIT: {
    label: "WAIT",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/30",
    Icon: Clock,
  },
  NO_SIGNAL: {
    label: "NO SIGNAL",
    color: "text-muted-foreground",
    bg: "bg-muted/10",
    border: "border-muted/30",
    Icon: MinusCircle,
  },
  NO_TRADE: {
    label: "NO TRADE",
    color: "text-muted-foreground",
    bg: "bg-muted/10",
    border: "border-muted/30",
    Icon: MinusCircle,
  },
};

const SIZE_CLASSES = {
  sm: "text-[10px] px-2 py-0.5 gap-1",
  md: "text-xs px-2.5 py-1 gap-1.5",
  lg: "text-sm px-3 py-1.5 gap-2",
};

const ICON_SIZE = {
  sm: "w-2.5 h-2.5",
  md: "w-3 h-3",
  lg: "w-4 h-4",
};

export function SignalBadge({ signal, size = "md", className }: SignalBadgeProps) {
  const config = SIGNAL_CONFIG[signal] ?? SIGNAL_CONFIG["NO_SIGNAL"];
  const { label, color, bg, border, Icon } = config;

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border font-mono font-bold tracking-wider",
        bg,
        border,
        color,
        SIZE_CLASSES[size],
        className
      )}
    >
      <Icon className={ICON_SIZE[size]} />
      {label}
    </span>
  );
}
