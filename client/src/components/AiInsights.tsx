import { Badge } from "@/components/ui/badge";
import { BrainCircuit, Lightbulb, TrendingDown } from "lucide-react";

export function AiInsights() {
  // Simulated AI insights based on semantic analysis of negative comments
  const insights = [
    {
      type: "critical",
      title: "Lentidão no Sistema",
      description: "28% dos detratores mencionaram 'sistema lento' ou 'travamento' nos últimos 7 dias.",
      impact: "-12 pts NPS",
      bpo: "Suporte Técnico"
    },
    {
      type: "warning",
      title: "Dificuldade de Cancelamento",
      description: "Aumento de reclamações sobre burocracia no processo de cancelamento.",
      impact: "-5 pts NPS",
      bpo: "Retenção"
    },
    {
      type: "info",
      title: "Inconsistência de Informações",
      description: "Clientes relatam receber orientações divergentes entre canais (Chat vs Voz).",
      impact: "-3 pts NPS",
      bpo: "Central B2C"
    }
  ];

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
        {insights.map((insight, index) => (
          <div 
            key={index} 
            className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group"
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                {insight.type === "critical" ? (
                  <TrendingDown className="w-4 h-4 text-red-400" />
                ) : (
                  <Lightbulb className="w-4 h-4 text-yellow-400" />
                )}
                <span className="font-medium text-white text-sm">{insight.title}</span>
              </div>
              <Badge variant="outline" className="bg-white/5 border-white/10 text-xs text-muted-foreground">
                {insight.bpo}
              </Badge>
            </div>
            
            <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
              {insight.description}
            </p>
            
            <div className="flex items-center justify-between">
              <span className={`text-xs font-bold px-2 py-1 rounded-md ${
                insight.type === "critical" ? "bg-red-500/20 text-red-300" : 
                insight.type === "warning" ? "bg-amber-500/20 text-amber-300" : 
                "bg-blue-500/20 text-blue-300"
              }`}>
                Impacto: {insight.impact}
              </span>
              <button className="text-[10px] text-primary hover:text-primary/80 underline opacity-0 group-hover:opacity-100 transition-opacity">
                Ver comentários relacionados
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
