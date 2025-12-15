import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MessageCircle, Send } from "lucide-react";
import { useState } from "react";

interface WhatsAppReportProps {
  nps: number;
  csat: number;
  volatility: number;
  totalSessions: number;
}

export function WhatsAppReport({ nps, csat, volatility, totalSessions }: WhatsAppReportProps) {
  const [phone, setPhone] = useState("5511965797982");
  const [isOpen, setIsOpen] = useState(false);

  const generateReportText = () => {
    const date = new Date().toLocaleDateString('pt-BR');
    return `📊 *Relatório Diário de Feedback - ${date}*

📈 *Métricas Principais:*
• NPS Global: ${nps.toFixed(1)}%
• CSAT Global: ${csat.toFixed(1)}%
• Volatilidade: ${volatility.toFixed(1)}%
• Total Sessões: ${totalSessions}

🚨 *Alertas Críticos:*
• Vendas B2B2C: NPS Crítico (-100%)
• Credenciamento: Alta taxa de piora

🔗 Acesse o dashboard completo: https://feedback-dashboard.manus.app

_Enviado automaticamente pelo Feedback Dashboard_`;
  };

  const [message, setMessage] = useState(generateReportText());

  const handleSend = () => {
    const encodedMessage = encodeURIComponent(message);
    const url = `https://api.whatsapp.com/send?phone=${phone}&text=${encodedMessage}`;
    window.open(url, '_blank');
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="glass border-white/10 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10 gap-2">
          <MessageCircle className="w-4 h-4" />
          Relatório WhatsApp
        </Button>
      </DialogTrigger>
      <DialogContent className="glass border-white/10 text-white sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MessageCircle className="w-5 h-5 text-emerald-400" />
            Enviar Relatório via WhatsApp
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Revise o resumo diário antes de enviar para o gestor.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="phone" className="text-white">Número (com DDI e DDD)</Label>
            <Input
              id="phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="bg-white/5 border-white/10 text-white"
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="message" className="text-white">Mensagem</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="bg-white/5 border-white/10 text-white min-h-[200px] font-mono text-xs"
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSend} className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2 w-full">
            <Send className="w-4 h-4" />
            Enviar Agora
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
