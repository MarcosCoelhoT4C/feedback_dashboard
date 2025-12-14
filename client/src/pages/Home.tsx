import { BarChartBPO } from "@/components/BarChartBPO";
import { DonutChart } from "@/components/DonutChart";
import { MetricCard } from "@/components/MetricCard";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockData } from "@/data/mockData";
import { subDays } from "date-fns";
import { AlertTriangle, CheckCircle2, Download, FileText, Filter, Printer, TrendingDown, Users } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "wouter";

export default function Home() {
  const [selectedBPO, setSelectedBPO] = useState<string>("all");
  const [selectedPeriod, setSelectedPeriod] = useState<string>("30");

  // Filter Data Logic
  const filteredData = useMemo(() => {
    const now = new Date();
    const cutoffDate = subDays(now, parseInt(selectedPeriod));
    
    return mockData.filter(item => {
      const itemDate = new Date(item.date);
      const matchesBPO = selectedBPO === "all" || item.bpo === selectedBPO;
      const matchesDate = itemDate >= cutoffDate;
      return matchesBPO && matchesDate;
    });
  }, [selectedBPO, selectedPeriod]);

  // Calculate Metrics based on filtered data
  const metrics = useMemo(() => {
    const total = filteredData.length;
    if (total === 0) return { nps: 0, csat: 0, volatility: 0, total: 0 };

    const promoters = filteredData.filter(d => d.npsStatus === "Promotor").length;
    const detractors = filteredData.filter(d => d.npsStatus === "Detrator").length;
    const nps = ((promoters - detractors) / total) * 100;

    const satisfied = filteredData.filter(d => d.csatStatus === "Satisfeito").length;
    const csat = (satisfied / total) * 100;

    // Mock volatility calculation (just for demo based on filtered subset)
    const volatility = (filteredData.filter(d => d.npsStatus !== "Neutro").length / total) * 30; 

    return {
      nps: nps.toFixed(1),
      csat: csat.toFixed(1),
      volatility: volatility.toFixed(1),
      total
    };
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

            <div className="h-8 w-[1px] bg-white/10 mx-2 hidden md:block" />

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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="NPS Global"
            value={`${metrics.nps}%`}
            trend={-5.2} // Static trend for demo
            trendLabel="vs mês anterior"
            icon={<TrendingDown className="w-5 h-5" />}
            status={parseFloat(metrics.nps) > 50 ? "success" : parseFloat(metrics.nps) > 0 ? "warning" : "danger"}
          />
          <MetricCard
            title="CSAT Global"
            value={`${metrics.csat}%`}
            trend={2.1}
            trendLabel="vs mês anterior"
            icon={<CheckCircle2 className="w-5 h-5" />}
            status={parseFloat(metrics.csat) > 70 ? "success" : "warning"}
          />
          <MetricCard
            title="Volatilidade"
            value={`${metrics.volatility}%`}
            trend={12.5}
            trendLabel="mudança de sentimento"
            icon={<AlertTriangle className="w-5 h-5" />}
            status="danger"
          />
          <MetricCard
            title="Total Sessões"
            value={String(metrics.total)}
            trend={8.4}
            trendLabel="novos feedbacks"
            icon={<Users className="w-5 h-5" />}
            status="neutral"
          />
        </div>

        {/* Main Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DonutChart
            title="Distribuição NPS (P3)"
            data={npsChartData}
            totalValue={String(metrics.nps)}
            totalLabel="NPS Score"
          />
          <DonutChart
            title="Distribuição CSAT (P3)"
            data={csatChartData}
            totalValue={`${metrics.csat}%`}
            totalLabel="Satisfeitos"
          />
        </div>

        {/* BPO Performance Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BarChartBPO
            title="NPS por BPO (Filtrado)"
            data={bpoPerformanceData}
            dataKey="value"
            unit="%"
          />
          
          {/* Insights Panel */}
          <div className="glass rounded-2xl p-6 flex flex-col h-full">
            <h3 className="text-lg font-semibold text-white mb-6 font-display">
              Insights Automáticos
            </h3>
            <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
              {parseFloat(metrics.nps) < 0 && (
                <div className="p-4 rounded-xl bg-destructive/10 border-l-4 border-destructive">
                  <h4 className="text-white font-semibold mb-1">NPS Negativo Detectado</h4>
                  <p className="text-muted-foreground text-sm">
                    O NPS atual está na zona crítica. Verifique os comentários de detratores em "Vendas B2B2C" e "Credenciamento".
                  </p>
                </div>
              )}
              
              <div className="p-4 rounded-xl bg-amber-500/10 border-l-4 border-amber-500">
                <h4 className="text-white font-semibold mb-1">Volatilidade Alta</h4>
                <p className="text-muted-foreground text-sm">
                  {metrics.volatility}% dos clientes mudaram de opinião recentemente. Foque em ações de retenção pós-atendimento.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-emerald-500/10 border-l-4 border-emerald-500">
                <h4 className="text-white font-semibold mb-1">Destaque Positivo</h4>
                <p className="text-muted-foreground text-sm">
                  Suporte Técnico mantém consistência acima de 50% de NPS. Replique o playbook para outras áreas.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
