# Documentação do Projeto: Feedback Dashboard

**Versão:** 1.0.0
**Data:** 15 de Dezembro de 2025
**Autor:** Manus AI

---

## 1. Visão Geral Executiva

O **Feedback Dashboard** é uma solução analítica de alta performance desenvolvida para monitorar, analisar e agir sobre métricas de satisfação do cliente (NPS e CSAT) em tempo real. Projetado para operações de atendimento complexas com múltiplos BPOs (Business Process Outsourcing), o sistema centraliza dados dispersos em uma interface visual intuitiva e futurista, permitindo tomadas de decisão rápidas baseadas em dados.

A aplicação combina visualização de dados avançada com recursos de inteligência artificial preditiva, gamificação para engajamento de equipes e ferramentas de comunicação direta (WhatsApp), tudo envelopado em uma experiência de usuário (UX) moderna e responsiva.

---

## 2. Especificações Funcionais

### 2.1. Painel de Controle (Dashboard)
O coração do sistema oferece uma visão holística da operação:
*   **KPIs em Tempo Real:** Monitoramento de NPS Global, CSAT Global, Índice de Volatilidade e Volume Total de Sessões.
*   **Comparativo Temporal:** Indicadores visuais (setas e percentuais) que comparam o desempenho atual com o período anterior (ex: últimos 30 dias vs 30 dias anteriores).
*   **Filtros Globais:** Capacidade de segmentar todos os dados do dashboard por:
    *   **BPO:** (Todos, Suporte Técnico, Vendas, Retenção, etc.)
    *   **Período:** (7, 15, 30 ou 90 dias).

### 2.2. Inteligência de Dados e IA
*   **Previsão de Tendência (Forecast):** Utiliza um modelo de regressão linear para projetar o NPS dos próximos 7 dias com base no histórico recente, permitindo antecipar quedas de qualidade.
*   **Mapa de Calor (Heatmap):** Visualização de matriz que cruza **Horários do Dia** com **Regiões (DDD)**, identificando focos críticos de insatisfação para otimização de escalas.
*   **Insights de IA:** Motor de análise que identifica automaticamente as causas raiz das avaliações negativas (ex: "Tempo de espera elevado") e sugere ações corretivas.
*   **Ciclo de Feedback:** Gestores podem marcar insights como "Em Análise" ou "Resolvido", fechando o ciclo de melhoria contínua.

### 2.3. Gestão Operacional e Engajamento
*   **Módulo de Metas:** Interface para definição de objetivos de NPS e CSAT, com barras de progresso que indicam visualmente a distância para o alvo.
*   **Gamificação (Ranking):** Lista dos "Top Agentes" baseada em performance, incentivando a competição saudável e o reconhecimento.
*   **Drill-down Interativo:** Clique em gráficos de barras (Desempenho por BPO) filtra automaticamente todo o dashboard para o setor selecionado.

### 2.4. Comunicação e Relatórios
*   **Relatório WhatsApp:** Geração automática de um resumo executivo em texto, pronto para ser enviado via WhatsApp Web para stakeholders, contendo as principais métricas do dia.
*   **Exportação de Dados:**
    *   **PDF:** Impressão formatada do dashboard para reuniões executivas.
    *   **CSV:** Download dos dados brutos para análises externas.
*   **Modo Apresentação (TV View):** Interface simplificada com rotação automática de slides e temas personalizáveis por departamento, ideal para exibição em monitores nas centrais de atendimento.

### 2.5. Experiência do Usuário (UX)
*   **Design System:** Estilo "Glassmorphism & Data Futurism" (Modo Escuro), utilizando transparências, desfoques e cores neon para destacar informações críticas.
*   **Responsividade Mobile-First:** Em dispositivos móveis, as grades de gráficos se transformam automaticamente em carrosséis deslizantes (Scroll Snap), garantindo usabilidade perfeita em telas pequenas.

---

## 3. Especificações Técnicas

### 3.1. Stack Tecnológica
O projeto foi construído utilizando uma stack moderna focada em performance e manutenibilidade:

*   **Frontend Framework:** React 19 (via Vite)
*   **Linguagem:** TypeScript
*   **Estilização:** Tailwind CSS 4 (com variáveis CSS nativas para temas)
*   **Componentes de UI:** Shadcn UI (baseado em Radix Primitives)
*   **Visualização de Dados:** Recharts (gráficos responsivos e customizáveis)
*   **Ícones:** Lucide React
*   **Manipulação de Datas:** date-fns
*   **Roteamento:** Wouter (leve e eficiente)

### 3.2. Arquitetura de Pastas
```
client/src/
├── components/         # Componentes reutilizáveis
│   ├── ui/             # Componentes base (Botões, Cards, Inputs)
│   ├── MetricCard.tsx  # Card de KPI com tendência
│   ├── ForecastChart.tsx # Gráfico de linha com projeção
│   ├── HeatmapChart.tsx  # Matriz de densidade
│   ├── WhatsAppReport.tsx # Integração com WhatsApp
│   └── ...
├── data/
│   └── mockData.ts     # Gerador de dados simulados e lógica de negócio
├── pages/
│   ├── Home.tsx        # Dashboard principal (Controller View)
│   ├── Comments.tsx    # Página de detalhamento de feedback
│   └── PresentationMode.tsx # Modo TV
├── App.tsx             # Configuração de rotas e temas
└── index.css           # Estilos globais e variáveis de tema
```

### 3.3. Decisões de Design Técnico
*   **Gerenciamento de Estado:** O estado da aplicação (filtros, dados filtrados) é gerenciado localmente no componente `Home.tsx` e propagado via props, mantendo a arquitetura simples e previsível sem a necessidade de Redux/Context complexos para este escopo.
*   **Responsividade:** Utilização extensiva de classes utilitárias do Tailwind (`grid-cols`, `hidden`, `lg:flex`) e lógica de CSS Scroll Snap para criar a experiência de carrossel no mobile sem JavaScript pesado.
*   **Impressão (PDF):** Estilos específicos de `@media print` foram adicionados ao `index.css` para ocultar elementos de navegação e ajustar o layout de fundo escuro para impressão em papel branco, garantindo legibilidade.
*   **Integração WhatsApp:** O link de compartilhamento é gerado dinamicamente no cliente usando `window.location.origin`, garantindo que funcione em qualquer ambiente de hospedagem (local, staging, produção) sem configuração manual.

### 3.4. Segurança e Performance
*   **Sanitização:** Todos os inputs de busca e filtros são tratados como strings controladas pelo React.
*   **Lazy Loading:** Componentes pesados e rotas secundárias podem ser carregados sob demanda (preparado para Code Splitting).
*   **Assets:** Fontes (Inter, Space Grotesk) são carregadas via Google Fonts com `display: swap` para evitar FOIT (Flash of Invisible Text).

---

## 4. Guia de Instalação e Execução

### Pré-requisitos
*   Node.js 18+
*   Gerenciador de pacotes `pnpm` (recomendado) ou `npm`

### Passos para Execução
1.  **Instalar dependências:**
    ```bash
    pnpm install
    ```

2.  **Rodar servidor de desenvolvimento:**
    ```bash
    pnpm dev
    ```
    O acesso estará disponível em `http://localhost:3000`.

3.  **Build para Produção:**
    ```bash
    pnpm build
    ```
    Os arquivos estáticos serão gerados na pasta `dist/`.

---

## 5. Próximos Passos (Roadmap Sugerido)
1.  **Backend Real:** Substituir `mockData.ts` por chamadas API REST/GraphQL para um backend real.
2.  **Autenticação:** Implementar login (OAuth/JWT) para proteger o acesso aos dados.
3.  **Testes Automatizados:** Adicionar testes unitários (Vitest) para os cálculos de métricas e componentes críticos.
