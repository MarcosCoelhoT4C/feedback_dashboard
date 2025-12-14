import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { mockAgents } from "@/data/mockData";
import { Medal, Trophy } from "lucide-react";

export function AgentRanking() {
  return (
    <div className="glass p-6 rounded-2xl h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-semibold text-white font-display flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-400" />
            Top Atendentes
          </h3>
          <p className="text-sm text-muted-foreground">Ranking mensal de performance</p>
        </div>
      </div>

      <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {mockAgents.map((agent, index) => (
          <div 
            key={agent.id} 
            className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
          >
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="h-10 w-10 border-2 border-primary/20">
                  <AvatarFallback className="bg-primary/20 text-primary font-bold">
                    {agent.avatar}
                  </AvatarFallback>
                </Avatar>
                {index < 3 && (
                  <div className="absolute -top-1 -right-1 bg-card rounded-full p-0.5 shadow-sm">
                    <Medal className={`w-3 h-3 ${
                      index === 0 ? "text-yellow-400" : 
                      index === 1 ? "text-gray-300" : 
                      "text-amber-600"
                    }`} />
                  </div>
                )}
              </div>
              <div>
                <p className="text-sm font-medium text-white">{agent.name}</p>
                <p className="text-xs text-muted-foreground">{agent.sessions} atendimentos</p>
              </div>
            </div>
            
            <div className="text-right">
              <div className="flex items-center gap-1 justify-end">
                <span className="text-sm font-bold text-emerald-400">{agent.npsAverage}</span>
                <span className="text-[10px] text-muted-foreground">NPS</span>
              </div>
              <div className="flex items-center gap-1 justify-end">
                <span className="text-xs font-medium text-blue-400">{agent.csatAverage}</span>
                <span className="text-[10px] text-muted-foreground">CSAT</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
