
const initialIncidents = [
  {
    id: "INC-0001",
    title: "Falha na autenticação",
    description: "Usuários apresentam falha ao tentar acessar a plataforma.",
    system: "API de autenticação",
    systemType: "API",
    environment: "Produção",
    category: "Indisponibilidade",
    priority: "Crítica",
    status: "Aberto",
    responsible: "Equipe de Operações",
    createdAt: "2026-11-30T08:30:00",
    resolvedAt: null,
    history: [
      {
        date: "2026-11-30T08:30:00",
        previousStatus: null,
        newStatus: "Aberto",
        observation: "Incidente registrado no ambiente demonstrativo."
      }
    ]
  },
  {
    id: "INC-0002",
    title: "Instabilidade nas requisições",
    description: "Aumento no tempo de resposta das requisições.",
    system: "Plataforma de pagamentos",
    systemType: "Plataforma",
    environment: "Produção",
    category: "Degradação de desempenho",
    priority: "Alta",
    status: "Em análise",
    responsible: "Equipe de Sustentação",
    createdAt: "2026-11-30T09:15:00",
    resolvedAt: null,
    history: [
      {
        date: "2026-11-30T09:15:00",
        previousStatus: null,
        newStatus: "Aberto",
        observation: "Incidente registrado no ambiente demonstrativo."
      },
      {
        date: "2026-11-30T09:40:00",
        previousStatus: "Aberto",
        newStatus: "Em análise",
        observation: "Análise inicial iniciada."
      }
    ]
  },
  {
    id: "INC-0003",
    title: "Atraso no envio de notificações",
    description: "Notificações apresentam atraso no processamento.",
    system: "Serviço de notificações",
    systemType: "Serviço",
    environment: "Homologação",
    category: "Degradação de desempenho",
    priority: "Média",
    status: "Resolvido",
    responsible: "Equipe de Sistemas",
    createdAt: "2026-11-29T14:00:00",
    resolvedAt: "2026-11-29T15:30:00",
    history: [
      {
        date: "2026-11-29T14:00:00",
        previousStatus: null,
        newStatus: "Aberto",
        observation: "Incidente registrado no ambiente demonstrativo."
      },
      {
        date: "2026-11-29T14:30:00",
        previousStatus: "Aberto",
        newStatus: "Em análise",
        observation: "Verificação do processamento iniciada."
      },
      {
        date: "2026-11-29T15:00:00",
        previousStatus: "Em análise",
        newStatus: "Em atendimento",
        observation: "Ajuste operacional iniciado."
      },
      {
        date: "2026-11-29T15:30:00",
        previousStatus: "Em atendimento",
        newStatus: "Resolvido",
        observation: "Processamento normalizado."
      }
    ]
  }
];

export default initialIncidents;
