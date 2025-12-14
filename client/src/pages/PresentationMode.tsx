import { AgentRanking } from "@/components/AgentRanking";
import { AiInsights } from "@/components/AiInsights";
import { ForecastChart } from "@/components/ForecastChart";
import { MetricCard } from "@/components/MetricCard";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockData } from "@/data/mockData";
import { addDays, format, subDays } from "date-fns";
import { AlertTriangle, CheckCircle2, Maximize2, Minimize2, Palette, TrendingDown, Users } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";

const THEMES = {
  default: {
    name: "Padrão (Operações)",
    bg: "bg-[#0a0b1e]",
    accent: "text-primary",
    gradient: "from-purple-500/5 via-transparent to-blue-500/5"
  },
  sales: {
    name: "Vendas (Comercial)",
    bg: "bg-[#1a0505]",
    accent: "text-rose-500",
    gradient: "from-rose-500/10 via-transparent to-orange-500/10"
  },
  support: {
    name: "Suporte (Técnico)",
    bg: "bg-[#021210]",
    accent: "text-emerald-500",
    gradient: "from-emerald-500/10 via-transparent to-teal-500/10"
  },
  retention: {
    name: "Retenção (CX)",
    bg: "bg-[#0f0518]",
    accent: "text-violet-500",
    gradient: "from-violet-500/10 via-transparent to-fuchsia-500/10"
  }
};

export default function PresentationMode() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTheme, setCurrentTheme] = useState<keyof typeof THEMES>("default");
  const totalSlides = 3;

  const theme = THEMES[currentTheme];

  // Auto-rotate slides every 15 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  // Reusing logic from Home.tsx for data consistency
  const filteredData = useMemo(() => {
    const now = new Date();
    const startDate = subDays(now, 30);
    return mockData.filter(item => new Date(item.date) >= startDate);
  }, []);

  const previousData = useMemo(() => {
    const now = new Date();
    const startDate = subDays(now, 60);
    const endDate = subDays(now, 30);
    return mockData.filter(item => {
      const date = new Date(item.date);
      return date >= startDate && date < endDate;
    });
  }, []);

  const calculateMetrics = (data: typeof mockData) => {
    const total = data.length;
    if (total === 0) return { nps: "0.0", csat: "0.0", volatility: "0.0", total };
    
    const promoters = data.filter(d => d.npsStatus === "Promotor").length;
    const detractors = data.filter(d => d.npsStatus === "Detrator").length;
    const nps = ((promoters - detractors) / total * 100).toFixed(1);
    
    const satisfied = data.filter(d => d.csatStatus === "Satisfeito").length;
    const csat = ((satisfied / total) * 100).toFixed(1);

    // Mock volatility calculation
    const volatility = (Math.random() * 30).toFixed(1);

    return { nps, csat, volatility, total };
  };

  const metrics = {
    current: calculateMetrics(filteredData),
    previous: calculateMetrics(previousData)
  };

  const forecastData = useMemo(() => {
    // Simplified forecast logic for presentation
    const dailyStats = filteredData.reduce((acc, item) => {
      const date = item.date.split('T')[0];
      if (!acc[date]) acc[date] = { total: 0, npsSum: 0 };
      acc[date].total++;
      acc[date].npsSum += item.nps;
      return acc;
    }, {} as Record<string, { total: number, npsSum: number }>);

    const sortedDates = Object.keys(dailyStats).sort();
    const historicalData = sortedDates.map(date => ({
      date,
      value: parseFloat((dailyStats[date].npsSum / dailyStats[date].total).toFixed(1)),
      forecast: null as number | null
    }));

    // Generate dummy forecast for visual
    const lastDate = new Date(sortedDates[sortedDates.length - 1]);
    const forecastPoints = Array.from({ length: 7 }, (_, i) => ({
      date: format(addDays(lastDate, i + 1), 'yyyy-MM-dd'),
      value: null,
      forecast: 8.5 + Math.random() // Random forecast around 8.5
    }));

    return [...historicalData, ...forecastPoints];
  }, [filteredData]);

  return (
    <div className={`min-h-screen ${theme.bg} text-white p-8 flex flex-col overflow-hidden relative transition-colors duration-1000`}>
      {/* Background Effects */}
      <div className="fixed inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
      <div className={`fixed top-0 left-0 w-full h-full bg-gradient-to-br ${theme.gradient} pointer-events-none transition-all duration-1000`} />

      {/* Header */}
      <div className="relative z-10 flex justify-between items-center mb-8">
        <div>
          <h1 className="text-4xl font-bold font-display tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            Feedback<span className={theme.accent}>Live</span>
          </h1>
          <p className="text-lg text-muted-foreground mt-1">Monitoramento em Tempo Real • {theme.name}</p>
        </div>
        <div className="flex items-center gap-4">
          
          <Select value={currentTheme} onValueChange={(v) => setCurrentTheme(v as keyof typeof THEMES)}>
            <SelectTrigger className="w-[180px] glass border-white/10 text-white">
              <Palette className="w-4 h-4 mr-2" />
              <SelectValue placeholder="Tema" />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(THEMES).map(([key, t]) => (
                <SelectItem key={key} value={key}>{t.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="h-8 w-[1px] bg-white/10 mx-2" />

          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <div 
                key={i} 
                className={`h-1.5 w-12 rounded-full transition-all duration-500 ${
                  currentSlide === i ? theme.accent.replace('text-', 'bg-') : "bg-white/10"
                }`} 
              />
            ))}
          </div>
          <Button variant="ghost" size="icon" onClick={toggleFullscreen} className="text-white/50 hover:text-white">
            {isFullscreen ? <Minimize2 /> : <Maximize2 />}
          </Button>
          <Link href="/">
            <Button variant="outline" className="glass border-white/10">Sair</Button>
          </Link>
        </div>
      </div>

      {/* Content Slides */}
      <div className="flex-1 relative z-10">
        {currentSlide === 0 && (
          <div className="grid grid-cols-4 gap-6 h-full animate-in fade-in slide-in-from-right duration-700">
            <MetricCard
              title="NPS GLOBAL"
              value={`${metrics.current.nps}%`}
              trend={parseFloat(metrics.current.nps) - parseFloat(metrics.previous.nps)}
              icon={<TrendingDown className="text-yellow-400" />}
            />
            <MetricCard
              title="CSAT GLOBAL"
              value={`${metrics.current.csat}%`}
              trend={parseFloat(metrics.current.csat) - parseFloat(metrics.previous.csat)}
              icon={<CheckCircle2 className="text-emerald-400" />}
            />
            <MetricCard
              title="VOLATILIDADE"
              value={`${metrics.current.volatility}%`}
              trend={parseFloat(metrics.current.volatility) - parseFloat(metrics.previous.volatility)}
              icon={<AlertTriangle className="text-rose-400" />}
            />
            <MetricCard
              title="TOTAL SESSÕES"
              value={String(metrics.current.total)}
              trend={((metrics.current.total - metrics.previous.total) / metrics.previous.total) * 100}
              icon={<Users className="text-blue-400" />}
            />
            <div className="col-span-4 h-[400px]">
              <ForecastChart title="Tendência de NPS (Últimos 30 dias + Previsão)" data={forecastData} />
            </div>
          </div>
        )}

        {currentSlide === 1 && (
          <div className="grid grid-cols-2 gap-8 h-full animate-in fade-in slide-in-from-right duration-700">
            <div className="h-full">
              <AgentRanking />
            </div>
            <div className="flex flex-col justify-center space-y-8">
              <div className="glass p-8 rounded-3xl border-l-4 border-primary">
                <h2 className="text-3xl font-bold text-white mb-2">Destaque do Mês</h2>
                <p className="text-xl text-primary mb-4">Ana Silva (Suporte Técnico)</p>
                <p className="text-muted-foreground text-lg">"Ana demonstrou empatia excepcional e resolveu 98% dos casos no primeiro contato. Um exemplo de dedicação!"</p>
              </div>
              <div className="glass p-8 rounded-3xl border-l-4 border-emerald-500">
                <h2 className="text-3xl font-bold text-white mb-2">Meta Batida!</h2>
                <p className="text-xl text-emerald-400 mb-4">Equipe Central OTA</p>
                <p className="text-muted-foreground text-lg">Atingiu 88% de CSAT, superando a meta de 85% pela terceira semana consecutiva.</p>
              </div>
            </div>
          </div>
        )}

        {currentSlide === 2 && (
          <div className="grid grid-cols-1 gap-8 h-full animate-in fade-in slide-in-from-right duration-700">
            <div className="h-full">
              <AiInsights />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
