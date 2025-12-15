import { AgentRanking } from "@/components/AgentRanking";
import { AiInsights } from "@/components/AiInsights";
import { BarChartBPO } from "@/components/BarChartBPO";
import { DonutChart } from "@/components/DonutChart";
import { ForecastChart } from "@/components/ForecastChart";
import { GoalProgress } from "@/components/GoalProgress";
import { GoalsDialog } from "@/components/GoalsDialog";
import { HeatmapChart } from "@/components/HeatmapChart";
import { MetricCard } from "@/components/MetricCard";
import { WhatsAppReport } from "@/components/WhatsAppReport";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { heatmapData, mockData } from "@/data/mockData";
import { addDays, format, subDays } from "date-fns";
import { AlertTriangle, CheckCircle2, Download, FileText, Filter, MonitorPlay, Printer, TrendingDown, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "wouter";

export default function Home() {
  const [selectedBPO, setSelectedBPO] = useState<string>("all");
  const [selectedPeriod, setSelectedPeriod] = useState<string>("30");
  const [goals, setGoals] = useState({ nps: 50, csat: 80 });

  // Filter Data Logic (Current Period)
  const filteredData = useMemo(() => {
    const now = new Date();
    const days = parseInt(selectedPeriod);
    const cutoffDate = subDays(now, days);
    
    return mockData.filter(item => {
      const itemDate = new Date(item.date);
      const matchesBPO = selectedBPO === "all" || item.bpo === selectedBPO;
      const matchesDate = itemDate >= cutoffDate;
      return matchesBPO && matchesDate;
    });
  }, [selectedBPO, selectedPeriod]);

  // Filter Data Logic (Previous Period for Comparison)
  const previousData = useMemo(() => {
    const now = new Date();
    const days = parseInt(selectedPeriod);
    const currentCutoff = subDays(now, days);
    const previousCutoff = subDays(currentCutoff, days);
    
    return mockData.filter(item => {
      const itemDate = new Date(item.date);
      const matchesBPO = selectedBPO === "all" || item.bpo === selectedBPO;
      const matchesDate = itemDate >= previousCutoff && itemDate < currentCutoff;
      return matchesBPO && matchesDate;
    });
  }, [selectedBPO, selectedPeriod]);

  // Helper to calculate metrics for a dataset
  const calculateMetrics = (data: typeof mockData) => {
    const total = data.length;
    if (total === 0) return { nps: 0, csat: 0, volatility: 0, total: 0 };

    const promoters = data.filter(d => d.npsStatus === "Promotor").length;
    const detractors = data.filter(d => d.npsStatus === "Detrator").length;
    const nps = ((promoters - detractors) / total) * 100;

    const satisfied = data.filter(d => d.csatStatus === "Satisfeito").length;
    const csat = (satisfied / total) * 100;

    const volatility = (data.filter(d => d.npsStatus !== "Neutro").length / total) * 30; 

    return {
      nps,
      csat,
      volatility,
      total
    };
  };

  // Calculate Current and Previous Metrics
  const metrics = useMemo(() => {
    const current = calculateMetrics(filteredData);
    const previous = calculateMetrics(previousData);

    return {
      current: {
        nps: current.nps.toFixed(1),
        csat: current.csat.toFixed(1),
        volatility: current.volatility.toFixed(1),
        total: current.total
      },
      trends: {
        nps: (current.nps - previous.nps).toFixed(1),
        csat: (current.csat - previous.csat).toFixed(1),
        volatility: (current.volatility - previous.volatility).toFixed(1),
        total: (((current.total - previous.total) / (previous.total || 1)) * 100).toFixed(1)
      }
    };
  }, [filteredData, previousData]);

  // Smart Alerts Logic
  const alerts = useMemo(() => {
    const bpoStats = filteredData.reduce((acc, item) => {
      if (!acc[item.bpo]) acc[item.bpo] = { total: 0, npsScore: 0, promoters: 0, detractors: 0 };
      acc[item.bpo].total++;
      if (item.npsStatus === "Promotor") acc[item.bpo].promoters++;
      if (item.npsStatus === "Detrator") acc[item.bpo].detractors++;
      return acc;
    }, {} as Record<string, { total: number, npsScore: number, promoters: number, detractors: number }>);

    const criticalBPOs = Object.entries(bpoStats)
      .map(([bpo, stats]) => {
        const nps = ((stats.promoters - stats.detractors) / stats.total) * 100;
        return { bpo, nps };
      })
      .filter(item => item.nps < 0) // Critical threshold: NPS < 0
      .sort((a, b) => a.nps - b.nps);

    return criticalBPOs;
  }, [filteredData]);

  // Forecast Data Logic
  const forecastData = useMemo(() => {
    // Group by date
    const dailyStats = filteredData.reduce((acc, item) => {
      const date = item.date.split('T')[0];
      if (!acc[date]) acc[date] = { total: 0, npsSum: 0 };
      acc[date].total++;
      acc[date].npsSum += item.nps; // Using raw NPS score for simplicity in trend
      return acc;
    }, {} as Record<string, { total: number, npsSum: number }>);

    const sortedDates = Object.keys(dailyStats).sort();
    const historicalData = sortedDates.map(date => ({
      date,
      value: parseFloat((dailyStats[date].npsSum / dailyStats[date].total).toFixed(1)),
      forecast: null as number | null
    }));

    // Simple Linear Regression for Forecast
    if (historicalData.length < 2) return historicalData;

    const n = historicalData.length;
    const x = historicalData.map((_, i) => i);
    const y = historicalData.map(d => d.value);

    const sumX = x.reduce((a, b) => a + b, 0);
    const sumY = y.reduce((a, b) => a + b, 0);
    const sumXY = x.reduce((a, b, i) => a + b * y[i], 0);
    const sumXX = x.reduce((a, b) => a + b * b, 0);

    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    // Generate next 7 days forecast
    const lastDate = new Date(sortedDates[sortedDates.length - 1]);
    const forecastPoints = Array.from({ length: 7 }, (_, i) => {
      const nextDate = addDays(lastDate, i + 1);
      const nextX = n + i;
      const predictedValue = Math.min(Math.max(slope * nextX + intercept, 0), 10); // Clamp between 0-10
      
      return {
        date: format(nextDate, 'yyyy-MM-dd'),
        value: null,
        forecast: parseFloat(predictedValue.toFixed(1))
      };
    });

    // Connect the last real point to the first forecast point for visual continuity
    const lastRealPoint = historicalData[historicalData.length - 1];
    if (lastRealPoint) {
      lastRealPoint.forecast = lastRealPoint.value;
    }

    return [...historicalData, ...forecastPoints];
  }, [filteredData]);

  // Prepare Chart Data
  const npsChartData = useMemo(() => [
    { name: "Promotores", value: filteredData.filter(d => d.npsStatus === "Promotor").length, color: "var(--chart-1)" },
    { name: "Neutros", value: filteredData.filter(d => d.npsStatus === "Neutro").length, color: "var(--chart-4)" },
    { name: "Detratores", value: filteredData.filter(d => d.npsStatus === "Detrator").length, color: "var(--destructive)" },
  ], [filteredData]);

  const csatChartData = useMemo(() => [
    { name: "Satisfeito", value: filteredData.filter(d => d.csatStatus === "Satisfeito").length, color: "var(--chart-1)" },
    { name: "Neutro", value: filteredData.filter(d => d.csatStatus === "Neutro").length, color: "var(--chart-4)" },
    { name: "Insatisfeito", value: filteredData.filter(d => d.csatStatus === "Insatisfeito").length, color: "var(--destructive)" },
  ], [filteredData]);

  // BPO Performance Data (only relevant when "all" BPOs selected, otherwise show single bar?)
  // For simplicity, we recalculate BPO breakdown based on filtered data
  const bpoPerformanceData = useMemo(() => {
    const bpoGroups = filteredData.reduce((acc, item) => {
      if (!acc[item.bpo]) acc[item.bpo] = { total: 0, promoters: 0, detractors: 0 };
      acc[item.bpo].total++;
      if (item.npsStatus === "Promotor") acc[item.bpo].promoters++;
      if (item.npsStatus === "Detrator") acc[item.bpo].detractors++;
      return acc;
    }, {} as Record<string, { total: number, promoters: number, detractors: number }>);

    return Object.entries(bpoGroups).map(([name, stats]) => ({
      name,
      value: parseFloat((((stats.promoters - stats.detractors) / stats.total) * 100).toFixed(1)),
      color: ((stats.promoters - stats.detractors) / stats.total) * 100 > 0 ? "var(--chart-1)" : "var(--destructive)"
    }));
  }, [filteredData]);

  const handleExport = () => {
    // Simple CSV Export
    const headers = ["ID,Data,BPO,NPS,CSAT,Comentario,Sentimento\n"];
    const rows = filteredData.map(d => 
      `${d.id},${d.date},${d.bpo},${d.nps},${d.csat},"${d.comment.replace(/"/g, '""')}",${d.sentiment}`
    );
    const csvContent = headers.concat(rows).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "feedback_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-background text-foreground p-4 md:p-8 overflow-x-hidden">
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto relative z-10 space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 tracking-tight">
              Feedback <span className="text-gradient">Dashboard</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Análise em tempo real de NPS e CSAT
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3 items-center">
            <Link href="/comments">
              <Button variant="outline" className="glass border-white/10 hover:bg-white/5">
                <FileText className="w-4 h-4 mr-2" />
                Ver Comentários
              </Button>
            </Link>
            
            <Button onClick={handleExport} variant="outline" className="glass border-white/10 hover:bg-white/5">
              <Download className="w-4 h-4 mr-2" />
              CSV
            </Button>

            <Button onClick={() => window.print()} variant="outline" className="glass border-white/10 hover:bg-white/5">
              <Printer className="w-4 h-4 mr-2" />
              PDF
            </Button>

            <WhatsAppReport 
              nps={parseFloat(metrics.current.nps)} 
              csat={parseFloat(metrics.current.csat)} 
              volatility={parseFloat(metrics.current.volatility)} 
              totalSessions={metrics.current.total} 
            />

            <div className="h-8 w-[1px] bg-white/10 mx-2 hidden md:block" />

            <GoalsDialog currentGoals={goals} onSave={setGoals} />

            <div className="flex items-center gap-2 glass px-3 py-1 rounded-lg">
              <Filter className="w-4 h-4 text-muted-foreground" />
              
              <Select value={selectedBPO} onValueChange={setSelectedBPO}>
                <SelectTrigger className="w-[180px] border-none bg-transparent focus:ring-0">
                  <SelectValue placeholder="Todos os BPOs" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os BPOs</SelectItem>
                  <SelectItem value="Suporte Técnico">Suporte Técnico</SelectItem>
                  <SelectItem value="Central OTA">Central OTA</SelectItem>
                  <SelectItem value="Central B2C">Central B2C</SelectItem>
                  <SelectItem value="Central B2B">Central B2B</SelectItem>
                  <SelectItem value="Vendas B2B2C">Vendas B2B2C</SelectItem>
                  <SelectItem value="Credenciamento">Credenciamento</SelectItem>
                  <SelectItem value="Retenção">Retenção</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="glass px-3 py-1 rounded-lg">
              <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
                <SelectTrigger className="w-[140px] border-none bg-transparent focus:ring-0">
                  <SelectValue placeholder="Período" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Últimos 7 dias</SelectItem>
                  <SelectItem value="15">Últimos 15 dias</SelectItem>
                  <SelectItem value="30">Últimos 30 dias</SelectItem>
                  <SelectItem value="90">Últimos 3 meses</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </header>

        {/* Key Metrics Grid */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 md:grid md:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:pb-0 scrollbar-hide">
          <div className="min-w-[85vw] md:min-w-0 snap-center">
            <MetricCard
              title="NPS Global"
            value={`${metrics.current.nps}%`}
            trend={parseFloat(metrics.trends.nps)}
            trendLabel="vs período anterior"
            icon={<TrendingDown className="w-5 h-5" />}
              status={parseFloat(metrics.current.nps) > 50 ? "success" : parseFloat(metrics.current.nps) > 0 ? "warning" : "danger"}
            />
          </div>
          <div className="min-w-[85vw] md:min-w-0 snap-center">
            <MetricCard
              title="CSAT Global"
            value={`${metrics.current.csat}%`}
            trend={parseFloat(metrics.trends.csat)}
            trendLabel="vs período anterior"
            icon={<CheckCircle2 className="w-5 h-5" />}
              status={parseFloat(metrics.current.csat) > 70 ? "success" : "warning"}
            />
          </div>
          <div className="min-w-[85vw] md:min-w-0 snap-center">
            <MetricCard
              title="Volatilidade"
            value={`${metrics.current.volatility}%`}
            trend={parseFloat(metrics.trends.volatility)}
            trendLabel="vs período anterior"
            icon={<AlertTriangle className="w-5 h-5" />}
              status="danger"
            />
          </div>
          <div className="min-w-[85vw] md:min-w-0 snap-center">
            <MetricCard
              title="Total Sessões"
            value={String(metrics.current.total)}
            trend={parseFloat(metrics.trends.total)}
            trendLabel="vs período anterior"
            icon={<Users className="w-5 h-5" />}
            status="neutral"
            />
          </div>
        </div>

        {/* Main Charts Section */}
        <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:pb-0 lg:auto-rows-min scrollbar-hide">
          {/* Column 1: Forecast & Heatmap (Stacked on Desktop, Slides on Mobile) */}
          <div className="contents lg:flex lg:flex-col lg:col-span-2 lg:gap-6">
            {/* Slide 1: Forecast */}
            <div className="min-w-[90vw] snap-center lg:min-w-0">
              <div className="h-[300px]">
                <ForecastChart 
                  title="Tendência e Previsão de NPS (IA)" 
                  data={forecastData} 
                />
              </div>
            </div>

            {/* Slide 2: Heatmap */}
            <div className="min-w-[90vw] snap-center lg:min-w-0">
              <HeatmapChart data={heatmapData} className="h-[300px]" />
            </div>
          </div>

          {/* Slide 3: Side Panel (Goals + Donut) */}
          <div className="min-w-[90vw] snap-center lg:col-span-1 lg:min-w-0 flex flex-col gap-6">
            <div className="glass p-6 rounded-2xl flex-1 flex flex-col justify-center">
              <h3 className="text-lg font-semibold text-white mb-4 font-display">Metas Operacionais</h3>
              <div className="space-y-6">
                <GoalProgress 
                  title="Meta de NPS" 
                  current={parseFloat(metrics.current.nps)} 
                  target={goals.nps} 
                />
                <GoalProgress 
                  title="Meta de CSAT" 
                  current={parseFloat(metrics.current.csat)} 
                  target={goals.csat} 
                  unit="%"
                />
              </div>
            </div>
            <div className="glass p-6 rounded-2xl flex-1">
               <DonutChart
                title="Distribuição NPS"
                data={npsChartData}
                totalValue={String(metrics.current.nps)}
                totalLabel="NPS Score"
              />
            </div>
          </div>
        </div>

        {/* Advanced Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <AgentRanking />
          </div>
          <div className="lg:col-span-1">
            <AiInsights />
          </div>
          <div className="lg:col-span-1">
            <div className="glass rounded-2xl p-6 flex flex-col h-full">
              <h3 className="text-lg font-semibold text-white mb-6 font-display flex items-center gap-2">
                Alertas Inteligentes
                {alerts.length > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-destructive text-white text-xs animate-pulse">
                    {alerts.length} Críticos
                  </span>
                )}
              </h3>
              <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                {alerts.map((alert) => (
                  <div key={alert.bpo} className="p-4 rounded-xl bg-destructive/10 border-l-4 border-destructive animate-in slide-in-from-right-5 duration-500">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="text-white font-semibold">{alert.bpo}</h4>
                      <span className="text-xs font-bold text-destructive bg-destructive/20 px-2 py-1 rounded">
                        NPS {alert.nps.toFixed(1)}
                      </span>
                    </div>
                    <p className="text-muted-foreground text-sm">
                      Desempenho crítico detectado. O NPS está negativo neste período. Ação imediata recomendada.
                    </p>
                  </div>
                ))}

                {parseFloat(metrics.current.nps) < 0 && (
                  <div className="p-4 rounded-xl bg-amber-500/10 border-l-4 border-amber-500">
                    <h4 className="text-white font-semibold mb-1">NPS Global em Alerta</h4>
                    <p className="text-muted-foreground text-sm">
                      A média geral está negativa ({metrics.current.nps}). Considere uma força-tarefa para reverter o quadro.
                    </p>
                  </div>
                )}
                
                {alerts.length === 0 && (
                  <div className="p-4 rounded-xl bg-emerald-500/10 border-l-4 border-emerald-500">
                    <h4 className="text-white font-semibold mb-1">Operação Estável</h4>
                    <p className="text-muted-foreground text-sm">
                      Nenhum BPO crítico detectado no período selecionado. Continue monitorando.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* BPO Performance Section */}
        <div className="grid grid-cols-1 gap-6">
          <BarChartBPO
            title="NPS por BPO (Clique para filtrar)"
            data={bpoPerformanceData}
            dataKey="value"
            unit="%"
            onBarClick={(bpo) => setSelectedBPO(bpo === selectedBPO ? "all" : bpo)}
          />
        </div>
      </div>
    </div>
  );
}
