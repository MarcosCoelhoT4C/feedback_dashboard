import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Target } from "lucide-react";
import { useState } from "react";

interface Goals {
  nps: number;
  csat: number;
}

interface GoalsDialogProps {
  currentGoals: Goals;
  onSave: (goals: Goals) => void;
}

export function GoalsDialog({ currentGoals, onSave }: GoalsDialogProps) {
  const [npsGoal, setNpsGoal] = useState(currentGoals.nps);
  const [csatGoal, setCsatGoal] = useState(currentGoals.csat);
  const [open, setOpen] = useState(false);

  const handleSave = () => {
    onSave({ nps: npsGoal, csat: csatGoal });
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="glass border-white/10 hover:bg-white/5">
          <Target className="w-4 h-4 mr-2" />
          Definir Metas
        </Button>
      </DialogTrigger>
      <DialogContent className="glass border-white/10 text-white sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Configurar Metas Operacionais</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Defina as metas globais de NPS e CSAT para o período. O progresso será calculado automaticamente.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="nps" className="text-right">
              Meta NPS
            </Label>
            <Input
              id="nps"
              type="number"
              value={npsGoal}
              onChange={(e) => setNpsGoal(Number(e.target.value))}
              className="col-span-3 bg-white/5 border-white/10 text-white"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="csat" className="text-right">
              Meta CSAT (%)
            </Label>
            <Input
              id="csat"
              type="number"
              value={csatGoal}
              onChange={(e) => setCsatGoal(Number(e.target.value))}
              className="col-span-3 bg-white/5 border-white/10 text-white"
            />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSave} className="bg-primary hover:bg-primary/90 text-white">
            Salvar Metas
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
