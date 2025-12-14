import { cn } from "@/lib/utils";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";

interface DataItem {
  name: string;
  value: number;
  color: string;
}

interface DonutChartProps {
  data: DataItem[];
  title: string;
  totalLabel?: string;
  totalValue?: string | number;
  className?: string;
}

export function DonutChart({
  data,
  title,
  totalLabel,
  totalValue,
  className,
}: DonutChartProps) {
  return (
    <div className={cn("glass rounded-2xl p-6 flex flex-col h-full", className)}>
      <h3 className="text-lg font-semibold text-white mb-6 font-display">
        {title}
      </h3>
      
      <div className="flex-1 min-h-[250px] relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.color} 
                  className="hover:opacity-80 transition-opacity duration-300 cursor-pointer"
                />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'rgba(20, 20, 30, 0.9)', 
                borderColor: 'rgba(255,255,255,0.1)',
                borderRadius: '12px',
                backdropFilter: 'blur(10px)',
                color: '#fff'
              }}
              itemStyle={{ color: '#fff' }}
            />
          </PieChart>
        </ResponsiveContainer>
        
        {/* Center Text */}
        {(totalValue || totalLabel) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            {totalValue && (
              <span className="text-3xl font-bold text-white font-display">
                {totalValue}
              </span>
            )}
            {totalLabel && (
              <span className="text-sm text-muted-foreground mt-1">
                {totalLabel}
              </span>
            )}
          </div>
        )}
      </div>
      
      {/* Legend */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        {data.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            <div 
              className="w-3 h-3 rounded-full shadow-[0_0_10px_rgba(0,0,0,0.5)]" 
              style={{ backgroundColor: item.color, boxShadow: `0 0 8px ${item.color}` }}
            />
            <span className="text-sm text-muted-foreground">{item.name}</span>
            <span className="text-sm font-medium text-white ml-auto">
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
