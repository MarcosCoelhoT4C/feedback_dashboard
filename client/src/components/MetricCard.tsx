import { cn } from "@/lib/utils";
import { ArrowDownIcon, ArrowUpIcon, MinusIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  trend?: number;
  trendLabel?: string;
  icon?: React.ReactNode;
  className?: string;
  status?: "success" | "warning" | "danger" | "neutral";
}

export function MetricCard({
  title,
  value,
  trend,
  trendLabel,
  icon,
  className,
  status = "neutral",
}: MetricCardProps) {
  const statusColor = {
    success: "text-emerald-400",
    warning: "text-amber-400",
    danger: "text-rose-400",
    neutral: "text-muted-foreground",
  };

  const trendColor = trend
    ? trend > 0
      ? "text-emerald-400"
      : trend < 0
      ? "text-rose-400"
      : "text-muted-foreground"
    : "text-muted-foreground";

  return (
    <div
      className={cn(
        "glass glass-hover rounded-2xl p-6 relative overflow-hidden group",
        className
      )}
    >
      {/* Background Glow Effect */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 blur-3xl rounded-full group-hover:bg-primary/20 transition-all duration-500" />
      
      <div className="flex justify-between items-start mb-4 relative z-10">
        <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          {title}
        </h3>
        {icon && (
          <div className={cn("p-2 rounded-lg bg-white/5", statusColor[status])}>
            {icon}
          </div>
        )}
      </div>
      
      <div className="relative z-10">
        <div className="text-4xl font-bold font-display tracking-tight text-white mb-2">
          {value}
        </div>
        
        {(trend !== undefined || trendLabel) && (
          <div className="flex items-center gap-2 text-sm">
            {trend !== undefined && (
              <span className={cn("flex items-center font-medium", trendColor)}>
                {trend > 0 ? (
                  <ArrowUpIcon className="w-4 h-4 mr-1" />
                ) : trend < 0 ? (
                  <ArrowDownIcon className="w-4 h-4 mr-1" />
                ) : (
                  <MinusIcon className="w-4 h-4 mr-1" />
                )}
                {Math.abs(trend)}%
              </span>
            )}
            {trendLabel && (
              <span className="text-muted-foreground/80">{trendLabel}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
