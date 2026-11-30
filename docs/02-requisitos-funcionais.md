# OpsMonitor — Requisitos Funcionais

## 1. Objetivo

Este documento descreve os requisitos funcionais do OpsMonitor, identificando as funcionalidades disponíveis para o usuário no ambiente demonstrativo.

## 2. Requisitos funcionais

### RF01 — Registrar incidentes
O sistema deve permitir o cadastro de novos incidentes, mediante o preenchimento das informações obrigatórias.

### RF02 — Gerar identificador único
O sistema deve gerar automaticamente um identificador exclusivo para cada incidente registrado, seguindo o padrão INC-0001.

### RF03 — Consultar incidentes
O sistema deve permitir a visualização dos incidentes cadastrados e de suas principais informações.

### RF04 — Pesquisar incidentes
O sistema deve permitir pesquisar incidentes pelo identificador ou título da ocorrência.

### RF05 — Editar incidentes
O sistema deve permitir a edição das informações cadastrais de um incidente existente.

### RF06 — Definir prioridade
O sistema deve permitir que o usuário defina manualmente a prioridade do incidente, entre as opções:
- Crítica
- Alta
- Média
- Baixa

### RF07 — Atualizar status
O sistema deve permitir a atualização do status de um incidente conforme o fluxo definido pelas regras de negócio.

### RF08 — Registrar histórico
O sistema deve registrar as alterações de status e as modificações cadastrais realizadas nos incidentes.

### RF09 — Registrar resolução
O sistema deve permitir a resolução de um incidente mediante o preenchimento da descrição da solução aplicada.

### RF10 — Reabrir incidentes
O sistema deve permitir a reabertura de incidentes resolvidos, mediante o registro de uma justificativa.

### RF11 — Filtrar incidentes
O sistema deve permitir a filtragem dos incidentes por status e prioridade.

### RF12 — Exibir indicadores operacionais
O sistema deve apresentar indicadores quantitativos dos incidentes, incluindo:
- Total de incidentes.
- Incidentes em aberto.
- Incidentes críticos.
- Incidentes resolvidos.

### RF13 — Apresentar gráficos e relatórios
O sistema deve disponibilizar informações consolidadas sobre a distribuição dos incidentes por prioridade, status e sistema afetado.

### RF14 — Exportar relatórios
O sistema deve permitir a exportação dos dados dos incidentes em formato CSV.

### RF15 — Exibir monitoramento demonstrativo
O sistema deve apresentar indicadores simulados de disponibilidade, tempo de resposta e situação operacional dos sistemas monitorados.

## 3. Observações

Os requisitos descritos correspondem às funcionalidades implementadas no ambiente demonstrativo do OpsMonitor.

O armazenamento dos registros é realizado localmente no navegador por meio do LocalStorage.