import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockData } from "@/data/mockData";
import { ArrowLeft, MessageSquare, Search, ThumbsDown, ThumbsUp } from "lucide-react";
import { useMemo, useState } from "react";
import { Link } from "wouter";

export default function Comments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sentimentFilter, setSentimentFilter] = useState("all");
  const [bpoFilter, setBpoFilter] = useState("all");

  const filteredComments = useMemo(() => {
    return mockData.filter(item => {
      const matchesSearch = item.comment.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            item.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSentiment = sentimentFilter === "all" || item.sentiment === sentimentFilter;
      const matchesBPO = bpoFilter === "all" || item.bpo === bpoFilter;
      
      return matchesSearch && matchesSentiment && matchesBPO;
    });
  }, [searchTerm, sentimentFilter, bpoFilter]);

  return (
    <div className="min-h-screen bg-background text-foreground p-4 md:p-8 overflow-x-hidden">
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-purple-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="container mx-auto relative z-10 space-y-8">
        {/* Header */}
        <header className="flex flex-col gap-4">
          <Link href="/">
            <Button variant="ghost" className="w-fit pl-0 hover:bg-transparent hover:text-primary">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Dashboard
            </Button>
          </Link>
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight font-display">
                Análise de <span className="text-gradient">Comentários</span>
              </h1>
              <p className="text-muted-foreground">
                Explore o feedback qualitativo dos clientes ({filteredComments.length} resultados)
              </p>
            </div>
          </div>
        </header>

        {/* Filters Bar */}
        <div className="glass p-4 rounded-xl flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Buscar por palavras-chave ou ID..." 
              className="pl-10 bg-white/5 border-white/10 focus:border-primary/50"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <Select value={sentimentFilter} onValueChange={setSentimentFilter}>
            <SelectTrigger className="w-full md:w-[200px] bg-white/5 border-white/10">
              <SelectValue placeholder="Sentimento" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Todos os Sentimentos</SelectItem>
              <SelectItem value="Positivo">Positivo</SelectItem>
              <SelectItem value="Neutro">Neutro</SelectItem>
              <SelectItem value="Negativo">Negativo</SelectItem>
            </SelectContent>
          </Select>

          <Select value={bpoFilter} onValueChange={setBpoFilter}>
            <SelectTrigger className="w-full md:w-[200px] bg-white/5 border-white/10">
              <SelectValue placeholder="BPO" />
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

        {/* Comments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredComments.map((item) => (
            <div key={item.id} className="glass p-6 rounded-xl flex flex-col gap-4 hover:bg-white/5 transition-colors group">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-md text-xs font-medium ${
                    item.sentiment === "Positivo" ? "bg-emerald-500/20 text-emerald-400" :
                    item.sentiment === "Negativo" ? "bg-rose-500/20 text-rose-400" :
                    "bg-amber-500/20 text-amber-400"
                  }`}>
                    {item.sentiment}
                  </span>
                  <span className="text-xs text-muted-foreground">{item.date.split('T')[0]}</span>
                </div>
                <span className="text-xs font-mono text-muted-foreground opacity-50 group-hover:opacity-100 transition-opacity">
                  {item.id}
                </span>
              </div>

              <p className="text-sm text-white/90 leading-relaxed">
                "{item.comment}"
              </p>

              <div className="mt-auto pt-4 border-t border-white/5 flex justify-between items-center text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-white/70">{item.bpo}</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1" title="NPS Score">
                    {item.nps >= 9 ? <ThumbsUp className="w-3 h-3 text-emerald-400" /> : 
                     item.nps <= 6 ? <ThumbsDown className="w-3 h-3 text-rose-400" /> : 
                     <MessageSquare className="w-3 h-3 text-amber-400" />}
                    <span>{item.nps}</span>
                  </div>
                  <div className="flex items-center gap-1" title="CSAT Score">
                    <span className={`w-2 h-2 rounded-full ${
                      item.csat >= 4 ? "bg-emerald-400" : 
                      item.csat <= 2 ? "bg-rose-400" : "bg-amber-400"
                    }`} />
                    <span>{item.csat}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredComments.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              Nenhum comentário encontrado com os filtros atuais.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
