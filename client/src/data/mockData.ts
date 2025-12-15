import { subDays } from "date-fns";

export interface FeedbackItem {
  id: string;
  date: string;
  bpo: string;
  nps: number;
  csat: number;
  npsStatus: "Promotor" | "Neutro" | "Detrator";
  csatStatus: "Satisfeito" | "Neutro" | "Insatisfeito";
  comment: string;
  sentiment: "Positivo" | "Neutro" | "Negativo";
  transbordo: boolean;
}

const BPOS = [
  "Suporte Técnico",
  "Central OTA",
  "Cliente Pass",
  "Portal e App",
  "Central B2C",
  "Retenção",
  "Central B2B",
  "Credenciamento",
  "Vendas B2B2C",
];

const COMMENTS_POSITIVE = [
  "Atendimento ágil e rápido, muito bom!",
  "Problema resolvido com sucesso, obrigado.",
  "Excelente atendimento, muito atencioso.",
  "Fui muito bem atendida e meu problema foi resolvido rápido.",
  "Gostei muito da clareza nas informações.",
  "Atendente super educado e prestativo.",
  "Rápido e eficiente, como deve ser.",
  "Amei o atendimento, nota 10!",
];

const COMMENTS_NEGATIVE = [
  "Não resolveu o problema e encerrou o atendimento.",
  "Experiência horrível, estou aguardando retorno há dias.",
  "Demora excessiva para falar com atendente.",
  "Informações desencontradas, cada um fala uma coisa.",
  "Péssimo, não recomendo para ninguém.",
  "Sistema lento e atendente sem preparo.",
  "Quero cancelar e não consigo.",
  "Falta de respeito com o cliente.",
];

const COMMENTS_NEUTRAL = [
  "Atendimento ok, mas demorou um pouco.",
  "Resolveu parcialmente, preciso aguardar.",
  "Normal, nada a destacar.",
  "Poderia ser mais rápido.",
  "O sistema estava instável.",
];

// Helper to generate random data based on report stats
export const generateMockData = (): FeedbackItem[] => {
  const data: FeedbackItem[] = [];
  const totalItems = 499;
  
  // Distribution weights based on report (approximate)
  // Suporte Técnico (High NPS) -> ~32% volume
  // Central B2C (Low NPS) -> ~32% volume
  // Others distributed
  
  for (let i = 0; i < totalItems; i++) {
    let bpo = BPOS[Math.floor(Math.random() * BPOS.length)];
    
    // Adjust BPO probability to match report volume roughly
    const rand = Math.random();
    if (rand < 0.32) bpo = "Suporte Técnico";
    else if (rand < 0.64) bpo = "Central B2C";
    else if (rand < 0.70) bpo = "Central OTA";
    
    let nps = 0;
    let csat = 0;
    let comment = "";
    let sentiment: "Positivo" | "Neutro" | "Negativo" = "Neutro";
    
    // Logic to match BPO performance characteristics
    if (["Suporte Técnico", "Central OTA", "Cliente Pass"].includes(bpo)) {
      // High performers
      if (Math.random() > 0.2) { // 80% good
        nps = Math.floor(Math.random() * 2) + 9; // 9-10
        csat = Math.floor(Math.random() * 2) + 4; // 4-5
        comment = COMMENTS_POSITIVE[Math.floor(Math.random() * COMMENTS_POSITIVE.length)];
        sentiment = "Positivo";
      } else {
        nps = Math.floor(Math.random() * 7); // 0-6
        csat = Math.floor(Math.random() * 3) + 1; // 1-3
        comment = COMMENTS_NEGATIVE[Math.floor(Math.random() * COMMENTS_NEGATIVE.length)];
        sentiment = "Negativo";
      }
    } else if (["Vendas B2B2C", "Credenciamento", "Central B2B"].includes(bpo)) {
      // Critical performers
      if (Math.random() > 0.8) { // 20% good only
        nps = Math.floor(Math.random() * 2) + 9;
        csat = Math.floor(Math.random() * 2) + 4;
        comment = COMMENTS_POSITIVE[Math.floor(Math.random() * COMMENTS_POSITIVE.length)];
        sentiment = "Positivo";
      } else {
        nps = Math.floor(Math.random() * 7);
        csat = Math.floor(Math.random() * 3) + 1;
        comment = COMMENTS_NEGATIVE[Math.floor(Math.random() * COMMENTS_NEGATIVE.length)];
        sentiment = "Negativo";
      }
    } else {
      // Average/Mixed
      const r = Math.random();
      if (r > 0.6) {
        nps = 9 + Math.floor(Math.random() * 2);
        csat = 4 + Math.floor(Math.random() * 2);
        comment = COMMENTS_POSITIVE[Math.floor(Math.random() * COMMENTS_POSITIVE.length)];
        sentiment = "Positivo";
      } else if (r > 0.3) {
        nps = 7 + Math.floor(Math.random() * 2);
        csat = 3;
        comment = COMMENTS_NEUTRAL[Math.floor(Math.random() * COMMENTS_NEUTRAL.length)];
        sentiment = "Neutro";
      } else {
        nps = Math.floor(Math.random() * 7);
        csat = 1 + Math.floor(Math.random() * 2);
        comment = COMMENTS_NEGATIVE[Math.floor(Math.random() * COMMENTS_NEGATIVE.length)];
        sentiment = "Negativo";
      }
    }

    // Date distribution (last 30 days)
    const date = subDays(new Date(), Math.floor(Math.random() * 30)).toISOString();

    data.push({
      id: `FB-${1000 + i}`,
      date,
      bpo,
      nps,
      csat,
      npsStatus: nps >= 9 ? "Promotor" : nps >= 7 ? "Neutro" : "Detrator",
      csatStatus: csat >= 4 ? "Satisfeito" : csat === 3 ? "Neutro" : "Insatisfeito",
      comment,
      sentiment,
      transbordo: Math.random() > 0.3, // 70% transbordo true
    });
  }
  
  return data.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const mockData = generateMockData();

export interface AgentData {
  id: string;
  name: string;
  avatar: string;
  npsAverage: number;
  csatAverage: number;
  sessions: number;
}

export const mockAgents: AgentData[] = [
  { id: "AGT-01", name: "Ana Silva", avatar: "AS", npsAverage: 9.8, csatAverage: 4.9, sessions: 142 },
  { id: "AGT-02", name: "Carlos Souza", avatar: "CS", npsAverage: 9.5, csatAverage: 4.8, sessions: 128 },
  { id: "AGT-03", name: "Beatriz Lima", avatar: "BL", npsAverage: 9.2, csatAverage: 4.7, sessions: 156 },
  { id: "AGT-04", name: "João Pedro", avatar: "JP", npsAverage: 8.9, csatAverage: 4.5, sessions: 110 },
  { id: "AGT-05", name: "Mariana Costa", avatar: "MC", npsAverage: 8.5, csatAverage: 4.2, sessions: 98 },
];

export const agentRankingData = [
  { id: 1, name: "Ana Silva", avatar: "https://i.pravatar.cc/150?u=1", nps: 78, csat: 92, tickets: 145, trend: "up" },
  { id: 2, name: "Carlos Santos", avatar: "https://i.pravatar.cc/150?u=2", nps: 72, csat: 88, tickets: 132, trend: "up" },
  { id: 3, name: "Mariana Costa", avatar: "https://i.pravatar.cc/150?u=3", nps: 65, csat: 85, tickets: 156, trend: "down" },
  { id: 4, name: "Pedro Oliveira", avatar: "https://i.pravatar.cc/150?u=4", nps: 82, csat: 95, tickets: 110, trend: "up" },
  { id: 5, name: "Julia Lima", avatar: "https://i.pravatar.cc/150?u=5", nps: 58, csat: 75, tickets: 98, trend: "down" },
];

// Heatmap data: Dissatisfaction volume by DDD and Hour (08:00 - 20:00)
export const heatmapData = [
  // DDD 11 (SP) - High volume, peaks at lunch and late afternoon
  { ddd: "11", hour: 8, value: 12 }, { ddd: "11", hour: 9, value: 15 }, { ddd: "11", hour: 10, value: 25 },
  { ddd: "11", hour: 11, value: 45 }, { ddd: "11", hour: 12, value: 68 }, { ddd: "11", hour: 13, value: 55 },
  { ddd: "11", hour: 14, value: 40 }, { ddd: "11", hour: 15, value: 35 }, { ddd: "11", hour: 16, value: 42 },
  { ddd: "11", hour: 17, value: 75 }, { ddd: "11", hour: 18, value: 82 }, { ddd: "11", hour: 19, value: 50 },
  { ddd: "11", hour: 20, value: 20 },

  // DDD 21 (RJ) - Peaks in the morning
  { ddd: "21", hour: 8, value: 25 }, { ddd: "21", hour: 9, value: 48 }, { ddd: "21", hour: 10, value: 52 },
  { ddd: "21", hour: 11, value: 35 }, { ddd: "21", hour: 12, value: 30 }, { ddd: "21", hour: 13, value: 25 },
  { ddd: "21", hour: 14, value: 20 }, { ddd: "21", hour: 15, value: 18 }, { ddd: "21", hour: 16, value: 22 },
  { ddd: "21", hour: 17, value: 35 }, { ddd: "21", hour: 18, value: 40 }, { ddd: "21", hour: 19, value: 28 },
  { ddd: "21", hour: 20, value: 15 },

  // DDD 31 (MG) - Consistent throughout the day
  { ddd: "31", hour: 8, value: 10 }, { ddd: "31", hour: 9, value: 12 }, { ddd: "31", hour: 10, value: 15 },
  { ddd: "31", hour: 11, value: 18 }, { ddd: "31", hour: 12, value: 20 }, { ddd: "31", hour: 13, value: 18 },
  { ddd: "31", hour: 14, value: 15 }, { ddd: "31", hour: 15, value: 14 }, { ddd: "31", hour: 16, value: 16 },
  { ddd: "31", hour: 17, value: 22 }, { ddd: "31", hour: 18, value: 25 }, { ddd: "31", hour: 19, value: 15 },
  { ddd: "31", hour: 20, value: 10 },

  // DDD 41 (PR) - Low volume
  { ddd: "41", hour: 8, value: 5 }, { ddd: "41", hour: 9, value: 8 }, { ddd: "41", hour: 10, value: 10 },
  { ddd: "41", hour: 11, value: 12 }, { ddd: "41", hour: 12, value: 15 }, { ddd: "41", hour: 13, value: 12 },
  { ddd: "41", hour: 14, value: 8 }, { ddd: "41", hour: 15, value: 6 }, { ddd: "41", hour: 16, value: 8 },
  { ddd: "41", hour: 17, value: 12 }, { ddd: "41", hour: 18, value: 14 }, { ddd: "41", hour: 19, value: 8 },
  { ddd: "41", hour: 20, value: 5 },
  
  // DDD 51 (RS) - Peaks at night
  { ddd: "51", hour: 8, value: 8 }, { ddd: "51", hour: 9, value: 10 }, { ddd: "51", hour: 10, value: 12 },
  { ddd: "51", hour: 11, value: 15 }, { ddd: "51", hour: 12, value: 18 }, { ddd: "51", hour: 13, value: 15 },
  { ddd: "51", hour: 14, value: 12 }, { ddd: "51", hour: 15, value: 10 }, { ddd: "51", hour: 16, value: 15 },
  { ddd: "51", hour: 17, value: 25 }, { ddd: "51", hour: 18, value: 35 }, { ddd: "51", hour: 19, value: 45 },
  { ddd: "51", hour: 20, value: 30 },
];
