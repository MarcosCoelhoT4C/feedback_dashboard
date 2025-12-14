import { BarChartBPO } from "@/components/BarChartBPO";
import { DonutChart } from "@/components/DonutChart";
import { MetricCard } from "@/components/MetricCard";
import { AlertTriangle, CheckCircle2, TrendingDown, Users } from "lucide-react";

export default function Home() {
  // Dados extraídos do relatório
  const npsData = [
    { name: "Promotores", value: 249, color: "var(--chart-1)" }, // Neon Green
    { name: "Neutros", value: 89, color: "var(--chart-4)" }, // Neon Orange
    { name: "Detratores", value: 160, color: "var(--destructive)" }, // Red
  ];

  const csatData = [
    { name: "Satisfeito", value: 338, color: "var(--chart-1)" },
    { name: "Neutro", value: 51, color: "var(--chart-4)" },
    { name: "Insatisfeito", value: 109, color: "var(--destructive)" },
  ];

  const bpoNPSData = [
    { name: "Suporte Técnico", value: 59.4, color: "var(--chart-1)" },
    { name: "Central OTA", value: 70.0, color: "var(--chart-1)" },
    { name: "Cliente Pass", value: 46.7, color: "var(--chart-2)" },
    { name: "Portal e App", value: 9.1, color: "var(--chart-4)" },
    { name: "Central B2C", value: 5.4, color: "var(--chart-4)" },
    { name: "Retenção", value: -23.5, color: "var(--destructive)" },
    { name: "Central B2B", value: -31.0, color: "var(--destructive)" },
    { name: "Credenciamento", value: -71.4, color: "var(--destructive)" },
    { name: "Vendas B2B2C", value: -100.0, color: "var(--destructive)" },
  ];

  const pioraData = [
    { name: "Vendas B2B2C", value: 100.0, color: "var(--destructive)" },
    { name: "Credenciamento", value: 50.0, color: "var(--destructive)" },
    { name: "Central B2B", value: 30.0, color: "var(--destructive)" },
    { name: "Retenção", value: 25.0, color: "var(--chart-4)" },
    { name: "Central B2C", value: 22.9, color: "var(--chart-4)" },
    { name: "Portal e App", value: 21.1, color: "var(--chart-4)" },
    { name: "Suporte Técnico", value: 8.8, color: "var(--chart-1)" },
    { name: "Central OTA", value: 4.8, color: "var(--chart-1)" },
    { name: "Cliente Pass", value: 3.9, color: "var(--chart-1)" },
  ];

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
          <div className="flex gap-3">
            <div className="glass px-4 py-2 rounded-full text-sm font-medium text-emerald-400 flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              Live Data
            </div>
            <div className="glass px-4 py-2 rounded-full text-sm font-medium text-muted-foreground">
              Dec 2025
            </div>
          </div>
        </header>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <MetricCard
            title="NPS Global"
            value="21.8%"
            trend={-5.2}
            trendLabel="vs mês anterior"
            icon={<TrendingDown className="w-5 h-5" />}
            status="warning"
          />
          <MetricCard
            title="CSAT Global"
            value="67.9%"
            trend={2.1}
            trendLabel="vs mês anterior"
            icon={<CheckCircle2 className="w-5 h-5" />}
            status="success"
          />
          <MetricCard
            title="Volatilidade"
            value="28.1%"
            trend={12.5}
            trendLabel="mudança de sentimento"
            icon={<AlertTriangle className="w-5 h-5" />}
            status="danger"
          />
          <MetricCard
            title="Total Sessões"
            value="499"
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
            data={npsData}
            totalValue="21.8"
            totalLabel="NPS Score"
          />
          <DonutChart
            title="Distribuição CSAT (P3)"
            data={csatData}
            totalValue="67.9%"
            totalLabel="Satisfeitos"
          />
        </div>

        {/* BPO Performance Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BarChartBPO
            title="NPS por BPO de Atendimento"
            data={bpoNPSData}
            dataKey="value"
            unit="%"
          />
          <BarChartBPO
            title="Taxa de Piora (Promotor → Detrator)"
            data={pioraData}
            dataKey="value"
            unit="%"
          />
        </div>

        {/* Insights & Recommendations */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="glass rounded-2xl p-6 lg:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4 font-display">
              Insights Críticos
            </h3>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-white/5 border-l-4 border-destructive">
                <h4 className="text-white font-semibold mb-1">Alerta Vermelho: Vendas B2B2C</h4>
                <p className="text-muted-foreground text-sm">
                  100% de taxa de detração e piora. Necessária auditoria imediata nos processos de venda e alinhamento de expectativas.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border-l-4 border-amber-500">
                <h4 className="text-white font-semibold mb-1">Volatilidade no Pós-Venda</h4>
                <p className="text-muted-foreground text-sm">
                  56 clientes (11.2%) mudaram de Promotor para Detrator. O "efeito lua de mel" desaparece rapidamente sem suporte contínuo.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border-l-4 border-emerald-500">
                <h4 className="text-white font-semibold mb-1">Otimização via Transbordo</h4>
                <p className="text-muted-foreground text-sm">
                  Clientes transferidos para humanos têm apenas 13% de detração, contra 77% nos retidos em canais digitais.
                </p>
              </div>
            </div>
          </div>

          <div className="glass rounded-2xl p-6">
            <h3 className="text-xl font-bold text-white mb-4 font-display">
              Ações Recomendadas
            </h3>
            <ul className="space-y-3">
              {[
                "Auditoria imediata em Vendas B2B2C",
                "Implementar follow-up para Promotores P2",
                "Aumentar transbordo para humanos",
                "Replicar playbook do Suporte Técnico",
                "Treinamento de empatia para Retenção",
              ].map((action, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-xs font-bold">
                    {i + 1}
                  </div>
                  {action}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
