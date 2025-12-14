import { Badge } from "@/components/ui/badge";
import { BrainCircuit, Lightbulb, TrendingDown } from "lucide-react";
import { useState } from "react";

interface Insight {
  id: number;
  type: "critical" | "warning" | "info";
  title: string;
  description: string;
  impact: string;
  bpo: string;
  status: string;
}

export function AiInsights() {
  // Simulated AI insights based on semantic analysis of negative comments
  const [insights, setInsights] = useState<Insight[]>([
    {
      id: 1,
      type: "critical",
      title: "Lentidão no Sistema",
      description: "28% dos detratores mencionaram 'sistema lento' ou 'travamento' nos últimos 7 dias.",
      impact: "-12 pts NPS",
      bpo: "Suporte Técnico",
      status: "pending" // pending, analyzing, resolved
    },
    {
      id: 2,
      type: "warning",
      title: "Dificuldade de Cancelamento",
      description: "Aumento de reclamações sobre burocracia no processo de cancelamento.",
      impact: "-5 pts NPS",
      bpo: "Retenção",
      status: "analyzing"
    },
    {
      id: 3,
      type: "info",
      title: "Inconsistência de Informações",
      description: "Clientes relatam receber orientações divergentes entre canais (Chat vs Voz).",
      impact: "-3 pts NPS",
      bpo: "Central B2C",
      status: "resolved"
    }
  ]);

  const handleStatusChange = (id: number, newStatus: string) => {
    setInsights(prev => prev.map(item => 
      item.id === id ? { ...item, status: newStatus } : item
    ));
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case "analyzing": return { label: "Em Análise", color: "bg-blue-500/20 text-blue-300 border-blue-500/30" };
      case "resolved": return { label: "Resolvido", color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30" };
      default: return { label: "Pendente", color: "bg-white/5 text-muted-foreground border-white/10" };
    }
  };

  return (
    <div className="glass p-6 rounded-2xl h-full flex flex-col">
      <div className="flex justify-between items-start mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white font-display flex items-center gap-2">
            <BrainCircuit className="w-5 h-5 text-purple-400" />
            Análise de Causa Raiz (IA)
          </h3>
          <p className="text-sm text-muted-foreground">Insights semânticos de detratores</p>
        </div>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {insights.map((insight) => (
          <div 
            key={insight.id} 
            className={`p-4 rounded-xl border transition-all group ${
              insight.status === "resolved" 
                ? "bg-emerald-900/10 border-emerald-500/20 opacity-75 hover:opacity-100" 
                : "bg-white/5 border-white/5 hover:bg-white/10"
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                {insight.type === "critical" ? (
                  <TrendingDown className="w-4 h-4 text-red-400" />
                ) : (
                  <Lightbulb className="w-4 h-4 text-yellow-400" />
                )}
                <span className={`font-medium text-sm ${insight.status === "resolved" ? "text-emerald-100 line-through decoration-emerald-500/50" : "text-white"}`}>
                  {insight.title}
                </span>
              </div>
              <Badge variant="outline" className="bg-white/5 border-white/10 text-xs text-muted-foreground">
                {insight.bpo}
              </Badge>
            </div>
            
            <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
              {insight.description}
            </p>
            
            <div className="flex items-center justify-between mb-3">
              <span className={`text-xs font-bold px-2 py-1 rounded-md ${
                insight.type === "critical" ? "bg-red-500/20 text-red-300" : 
                insight.type === "warning" ? "bg-amber-500/20 text-amber-300" : 
                "bg-blue-500/20 text-blue-300"
              }`}>
                Impacto: {insight.impact}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 mt-2 pt-2 border-t border-white/5">
              {insight.status !== "analyzing" && insight.status !== "resolved" && (
                <button 
                  onClick={() => handleStatusChange(insight.id, "analyzing")}
                  className="flex-1 text-[10px] bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 py-1.5 rounded transition-colors"
                >
                  Iniciar Análise
                </button>
              )}
              {insight.status === "analyzing" && (
                <button 
                  onClick={() => handleStatusChange(insight.id, "resolved")}
                  className="flex-1 text-[10px] bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 py-1.5 rounded transition-colors"
                >
                  Marcar Resolvido
                </button>
              )}
              <div className={`px-2 py-1 rounded text-[10px] border ${getStatusBadge(insight.status).color}`}>
                {getStatusBadge(insight.status).label}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
