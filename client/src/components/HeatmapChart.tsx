import { cn } from "@/lib/utils";
import { Cell, ResponsiveContainer, Scatter, ScatterChart, Tooltip, XAxis, YAxis, ZAxis } from "recharts";

interface HeatmapData {
  ddd: string;
  hour: number;
  value: number;
}

interface HeatmapChartProps {
  data: HeatmapData[];
  className?: string;
}

export function HeatmapChart({ data, className }: HeatmapChartProps) {
  // Normalize data for scatter plot
  // X: Hour (8-20), Y: DDD (index), Z: Value (intensity)
  
  const ddds = Array.from(new Set(data.map(d => d.ddd))).sort();
  
  const chartData = data.map(d => ({
    x: d.hour,
    y: ddds.indexOf(d.ddd),
    z: d.value,
    ddd: d.ddd,
    hour: d.hour,
    value: d.value
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="glass p-3 rounded-lg border border-white/10 text-xs">
          <p className="font-bold text-white mb-1">DDD {data.ddd} às {data.hour}:00</p>
          <p className="text-muted-foreground">Volume de Insatisfação: <span className="text-red-400 font-bold">{data.value}</span></p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className={cn("glass rounded-2xl p-6 flex flex-col h-full", className)}>
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white font-display">
          Mapa de Calor de Insatisfação
        </h3>
        <p className="text-sm text-muted-foreground">Volume de reclamações por DDD e Horário</p>
      </div>
      
      <div className="flex-1 min-h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <ScatterChart
            margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
          >
            <XAxis 
              type="number" 
              dataKey="x" 
              name="Horário" 
              domain={[8, 20]} 
              tickCount={13}
              stroke="rgba(255,255,255,0.3)"
              tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }}
              tickFormatter={(val) => `${val}h`}
            />
            <YAxis 
              type="number" 
              dataKey="y" 
              name="DDD" 
              domain={[0, ddds.length - 1]} 
              tickCount={ddds.length}
              stroke="rgba(255,255,255,0.3)"
              tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12 }}
              tickFormatter={(val) => `DDD ${ddds[val]}`}
              width={60}
            />
            <ZAxis type="number" dataKey="z" range={[50, 400]} name="Volume" />
            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3' }} />
            <Scatter data={chartData} shape="circle">
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={entry.value > 50 ? "#ef4444" : entry.value > 30 ? "#f97316" : "#3b82f6"} 
                  fillOpacity={0.8}
                />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
