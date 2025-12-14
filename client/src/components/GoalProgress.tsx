import { Progress } from "@/components/ui/progress";
import { Target } from "lucide-react";

interface GoalProgressProps {
  title: string;
  current: number;
  target: number;
  unit?: string;
}

export function GoalProgress({ title, current, target, unit = "" }: GoalProgressProps) {
  const progress = Math.min(Math.max((current / target) * 100, 0), 100);
  const isAchieved = current >= target;

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <span className="text-muted-foreground flex items-center gap-1.5">
          <Target className="w-3 h-3" />
          {title}
        </span>
        <span className={`font-medium ${isAchieved ? "text-emerald-400" : "text-white"}`}>
          {current}{unit} <span className="text-muted-foreground text-xs">/ {target}{unit}</span>
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/5">
        <div
          className={`h-full w-full flex-1 transition-all ${isAchieved ? "bg-emerald-500" : "bg-primary"}`}
          style={{ transform: `translateX(-${100 - (progress || 0)}%)` }}
        />
      </div>
    </div>
  );
}
