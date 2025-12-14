import { cn } from "@/lib/utils";
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

interface BPOData {
  name: string;
  value: number;
  color?: string;
}

interface BarChartBPOProps {
  data: BPOData[];
  title: string;
  dataKey: string;
  className?: string;
  unit?: string;
  onBarClick?: (bpoName: string) => void;
}

export function BarChartBPO({
  data,
  title,
  dataKey,
  className,
  unit = "",
  onBarClick,
}: BarChartBPOProps) {
  // Sort data by value descending
  const sortedData = [...data].sort((a, b) => b.value - a.value);

  return (
    <div className={cn("glass rounded-2xl p-6 flex flex-col h-full", className)}>
      <h3 className="text-lg font-semibold text-white mb-6 font-display">
        {title}
      </h3>
      
      <div className="flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={sortedData}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.05)" />
            <XAxis 
              type="number" 
              stroke="rgba(255,255,255,0.3)" 
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
              domain={[0, 100]}
            />
            <YAxis 
              dataKey="name" 
              type="category" 
              width={150}
              stroke="rgba(255,255,255,0.3)"
              tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: 'rgba(255,255,255,0.05)' }}
              contentStyle={{ 
                backgroundColor: 'rgba(20, 20, 30, 0.9)', 
                borderColor: 'rgba(255,255,255,0.1)',
                borderRadius: '12px',
                backdropFilter: 'blur(10px)',
                color: '#fff'
              }}
              formatter={(value: number) => [`${value}${unit}`, title]}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
              {sortedData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color || (entry.value > 50 ? "var(--chart-1)" : entry.value > 0 ? "var(--chart-4)" : "var(--destructive)")}
                  className={cn("transition-all duration-300 hover:opacity-80", onBarClick && "cursor-pointer hover:brightness-110")}
                  onClick={() => onBarClick?.(entry.name)}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
